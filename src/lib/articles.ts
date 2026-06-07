import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { CATEGORIES } from "./constants"

export type Article = {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  content: string
  category: string
  image: string
  featured: boolean
  tags: string[]
  readingTime: number
}

const contentDirs = ["articles", ...CATEGORIES.map((c) => c.slug)]

function getContentPaths(): { dir: string; files: string[] }[] {
  return contentDirs
    .map((dir) => {
      const dirPath = path.join(process.cwd(), "src", "content", dir)
      if (!fs.existsSync(dirPath)) return null
      const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".mdx"))
      return { dir, files }
    })
    .filter(Boolean) as { dir: string; files: string[] }[]
}

export function getAllArticles(): Article[] {
  const articles: Article[] = []
  for (const { dir, files } of getContentPaths()) {
    for (const file of files) {
      const filePath = path.join(process.cwd(), "src", "content", dir, file)
      const source = fs.readFileSync(filePath, "utf-8")
      const { data, content } = matter(source)
      const wordCount = content.split(/\s+/).length
      articles.push({
        slug: file.replace(/\.mdx$/, ""),
        title: data.title || "Untitled",
        date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
        author: data.author || "SportBox Staff",
        excerpt: data.excerpt || "",
        content,
        category: data.category || dir,
        image: data.image || "/images/sports/default.jpg",
        featured: data.featured || false,
        tags: data.tags || [],
        readingTime: Math.max(1, Math.ceil(wordCount / 200)),
      })
    }
  }
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getFeaturedArticles(limit = 5): Article[] {
  return getAllArticles().filter((a) => a.featured).slice(0, limit)
}

export function getRecentArticles(limit = 10): Article[] {
  return getAllArticles().slice(0, limit)
}

export function getArticlesByCategory(category: string, limit?: number): Article[] {
  const articles = getAllArticles().filter(
    (a) => a.category.toLowerCase() === category.toLowerCase()
  )
  return limit ? articles.slice(0, limit) : articles
}

export function getArticleBySlug(slug: string): Article | null {
  return getAllArticles().find((a) => a.slug === slug) || null
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return getAllArticles()
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, limit)
}

export function getCategoriesWithCount(): { slug: string; name: string; count: number }[] {
  const articles = getAllArticles()
  return CATEGORIES.map((cat) => ({
    ...cat,
    count: articles.filter((a) => a.category === cat.slug).length,
  })).filter((c) => c.count > 0)
}

export function getAllSlugs(): string[] {
  return getAllArticles().map((a) => a.slug)
}
