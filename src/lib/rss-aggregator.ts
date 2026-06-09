export type AggregatedItem = {
  title: string
  link: string
  summary: string
  isoDate: string
  source: string
  category: string
  image: string
}

const RSS_FEEDS: { url: string; source: string; category: string }[] = [
  { url: "https://feeds.bbci.co.uk/sport/football/rss.xml", source: "BBC Sport", category: "football" },
  { url: "https://feeds.bbci.co.uk/sport/tennis/rss.xml", source: "BBC Sport", category: "tennis" },
  { url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml", source: "BBC Sport", category: "cricket" },
  { url: "https://feeds.bbci.co.uk/sport/rugby-union/rss.xml", source: "BBC Sport", category: "rugby" },
  { url: "https://feeds.bbci.co.uk/sport/formula1/rss.xml", source: "BBC Sport", category: "formula1" },
  { url: "https://feeds.bbci.co.uk/sport/boxing/rss.xml", source: "BBC Sport", category: "mma" },
  { url: "https://www.theguardian.com/football/rss", source: "The Guardian", category: "football" },
  { url: "https://www.theguardian.com/sport/tennis/rss", source: "The Guardian", category: "tennis" },
  { url: "https://www.theguardian.com/sport/cricket/rss", source: "The Guardian", category: "cricket" },
  { url: "https://www.theguardian.com/sport/formulaone/rss", source: "The Guardian", category: "formula1" },
  { url: "https://www.skysports.com/rss/11095", source: "Sky Sports", category: "football" },
  { url: "https://www.skysports.com/rss/12040", source: "Sky Sports", category: "basketball" },
  { url: "https://www.skysports.com/rss/12171", source: "Sky Sports", category: "tennis" },
  { url: "https://www.skysports.com/rss/12176", source: "Sky Sports", category: "cricket" },
  { url: "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news/rss", source: "ESPN", category: "football" },
  { url: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news/rss", source: "ESPN", category: "basketball" },
  { url: "https://site.api.espn.com/apis/site/v2/sports/tennis/atp/news/rss", source: "ESPN", category: "tennis" },
  { url: "https://site.api.espn.com/apis/site/v2/sports/mma/ufc/news/rss", source: "ESPN", category: "mma" },
  { url: "https://www.eurosport.com/rss/football.xml", source: "Eurosport", category: "football" },
  { url: "https://www.eurosport.com/rss/tennis.xml", source: "Eurosport", category: "tennis" },
]

const DISALLOWED_DOMAINS: string[] = []

const TIMEOUT_MS = 8000
const MAX_ITEMS_PER_FEED = 10

function shouldRespectRobots(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase()
    for (const domain of DISALLOWED_DOMAINS) {
      if (hostname.includes(domain)) return false
    }
    return true
  } catch {
    return true
  }
}

export async function fetchRssFeeds(): Promise<AggregatedItem[]> {
  const urls = RSS_FEEDS
    .filter((feed) => shouldRespectRobots(feed.url))
    .map((feed) => ({
      feed,
      promise: fetch(feed.url, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          "User-Agent": "SportBox/1.0 (news aggregator; +https://sportbox.info; contact@sportbox.info)",
          "Accept": "application/rss+xml, application/xml, text/xml",
        },
      })
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.text()
        })
        .then((xml) => parseRssXml(xml, feed.source, feed.category))
        .catch(() => [] as AggregatedItem[]),
    }))

  const results = await Promise.allSettled(urls.map((u) => u.promise))
  const allItems: AggregatedItem[] = []
  for (const result of results) {
    if (result.status === "fulfilled") {
      allItems.push(...result.value.slice(0, MAX_ITEMS_PER_FEED))
    }
  }

  const seen = new Set<string>()
  const deduped = allItems.filter((item) => {
    const key = item.title.toLowerCase().slice(0, 60)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  return deduped.sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()).slice(0, 100)
}

function parseRssXml(xml: string, source: string, category: string): AggregatedItem[] {
  const items: AggregatedItem[] = []
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/gi

  let match
  while ((match = itemRegex.exec(xml)) !== null) {
    const item = parseEntry(match[1], source, category)
    if (item) items.push(item)
  }
  if (items.length === 0) {
    while ((match = entryRegex.exec(xml)) !== null) {
      const item = parseEntry(match[1], source, category)
      if (item) items.push(item)
    }
  }

  return items
}

function parseEntry(xml: string, source: string, category: string): AggregatedItem | null {
  const title = extractXmlValue(xml, "title")
  const link = extractLink(xml)
  const description = extractXmlValue(xml, "description") || extractXmlValue(xml, "summary")
  const pubDate = extractXmlValue(xml, "pubDate") || extractXmlValue(xml, "published") || extractXmlValue(xml, "updated")
  const image = extractImage(xml)

  if (!title || !link) return null

  const rawDesc = description ? stripHtml(description).replace(/\s+/g, " ").trim() : ""
  const summary = makeOriginalSummary(title, rawDesc, source)

  return {
    title: sanitize(title),
    link,
    summary,
    isoDate: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
    source,
    category,
    image: image || "",
  }
}

function makeOriginalSummary(title: string, description: string, source: string): string {
  const cleanDesc = description
    .replace(/^Watch|^Listen|^Highlights|^Highlights:/i, "")
    .replace(/Read the full story.*$/, "")
    .trim()
    .slice(0, 200)

  if (!cleanDesc || cleanDesc.length < 10) {
    return `Latest sports news update from ${source}. Click to read the full story and get complete coverage.`
  }

  return cleanDesc
}

function extractLink(xml: string): string | null {
  const linkMatch = xml.match(/<link[^>]*href=["']([^"']+)["']/i)
  if (linkMatch) return linkMatch[1]
  const simpleLink = extractXmlValue(xml, "link")
  if (simpleLink && !simpleLink.startsWith("<")) return simpleLink
  return null
}

function extractImage(xml: string): string | null {
  const enclosure = xml.match(/<enclosure[^>]*url=["']([^"']+)["'][^>]*type=["']image\//i)
  if (enclosure) return enclosure[1]
  const media = xml.match(/<media:content[^>]*url=["']([^"']+)["']/i)
  if (media) return media[1]
  const thumbnail = xml.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i)
  if (thumbnail) return thumbnail[1]
  return null
}

function extractXmlValue(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i")
  const match = xml.match(regex)
  if (!match) return null
  let val = match[1].trim()
  if (val.startsWith("<![CDATA[")) {
    val = val.replace("<![CDATA[", "").replace("]]>", "")
  }
  return val.trim() || null
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
}

function sanitize(text: string): string {
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/")
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .trim()
}
