import fs from "fs"
import path from "path"
import { fetchRssFeeds, type AggregatedItem } from "./rss-aggregator"
import { getAllArticles, type Article } from "./articles"

export type ContentItem = Article | AggregatedItem

const CACHE_DIR = path.join(process.cwd(), ".cache")
const AGGREGATED_CACHE = path.join(CACHE_DIR, "aggregated.json")
const SCORES_CACHE = path.join(CACHE_DIR, "scores.json")
const CACHE_TTL_MS = 5 * 60 * 1000

export function ensureCacheDir() {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true })
  }
}

export async function getAggregatedContent(forceRefresh = false): Promise<AggregatedItem[]> {
  ensureCacheDir()

  if (!forceRefresh && fs.existsSync(AGGREGATED_CACHE)) {
    const stats = fs.statSync(AGGREGATED_CACHE)
    if (Date.now() - stats.mtimeMs < CACHE_TTL_MS) {
      return JSON.parse(fs.readFileSync(AGGREGATED_CACHE, "utf-8"))
    }
  }

  try {
    const items = await fetchRssFeeds()
    fs.writeFileSync(AGGREGATED_CACHE, JSON.stringify(items), "utf-8")
    return items
  } catch {
    if (fs.existsSync(AGGREGATED_CACHE)) {
      return JSON.parse(fs.readFileSync(AGGREGATED_CACHE, "utf-8"))
    }
    return []
  }
}

export function getCachedAggregated(): AggregatedItem[] {
  ensureCacheDir()
  if (fs.existsSync(AGGREGATED_CACHE)) {
    return JSON.parse(fs.readFileSync(AGGREGATED_CACHE, "utf-8"))
  }
  return []
}

export function getAllContent(): ContentItem[] {
  const staticArticles = getAllArticles()
  const aggregated = getCachedAggregated()

  const combined: ContentItem[] = [
    ...staticArticles.map((a) => ({
      ...a,
      _type: "article" as const,
    })),
    ...aggregated.map((a) => ({
      ...a,
      _type: "aggregated" as const,
    })),
  ]

  return combined.sort((a, b) => {
    const dateA = "isoDate" in a ? a.isoDate : a.date
    const dateB = "isoDate" in b ? b.isoDate : b.date
    return new Date(dateB).getTime() - new Date(dateA).getTime()
  })
}

export function getContentByCategory(category: string): ContentItem[] {
  return getAllContent().filter((item) => {
    if ("category" in item && typeof item.category === "string") {
      return item.category.toLowerCase() === category.toLowerCase()
    }
    return false
  })
}

export function searchContent(query: string): ContentItem[] {
  const q = query.toLowerCase()
  return getAllContent().filter((item) => {
    const title = item.title?.toLowerCase() || ""
    const excerpt = "excerpt" in item ? (item.excerpt?.toLowerCase() || "") : ("contentSnippet" in item ? (item.contentSnippet?.toLowerCase() || "") : "")
    return title.includes(q) || excerpt.includes(q)
  })
}

export function getFeaturedContent(limit = 5): ContentItem[] {
  const all = getAllContent()
  const featured = all.filter((item) => "_type" in item && item._type === "article" && "featured" in item && item.featured)
  return featured.slice(0, limit)
}

export function getRecentContent(limit = 10): ContentItem[] {
  return getAllContent().slice(0, limit)
}
