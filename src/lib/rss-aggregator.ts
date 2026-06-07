export type AggregatedItem = {
  title: string
  link: string
  contentSnippet: string
  isoDate: string
  source: string
  category: string
}

const RSS_FEEDS: { url: string; source: string; category: string }[] = [
  { url: "https://www.bbc.com/sport/football/rss.xml", source: "BBC Sport", category: "football" },
  { url: "https://www.theguardian.com/football/rss", source: "The Guardian", category: "football" },
  { url: "https://www.skysports.com/rss/11095", source: "Sky Sports", category: "football" },
  { url: "https://www.espn.com/espn/rss/sports/news", source: "ESPN", category: "football" },
]

export async function fetchRssFeeds(): Promise<AggregatedItem[]> {
  const allItems: AggregatedItem[] = []
  for (const feed of RSS_FEEDS) {
    try {
      const response = await fetch(feed.url, {
        signal: AbortSignal.timeout(5000),
        headers: { "User-Agent": "SportBot/1.0" },
      })
      const xml = await response.text()
      const items = parseRssXml(xml, feed.source, feed.category)
      allItems.push(...items)
    } catch {
      continue
    }
  }
  return allItems.sort((a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime())
}

function parseRssXml(xml: string, source: string, category: string): AggregatedItem[] {
  const items: AggregatedItem[] = []
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi
  let match
  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1]
    const title = extractXmlValue(itemXml, "title")
    const link = extractXmlValue(itemXml, "link")
    const description = extractXmlValue(itemXml, "description")
    const pubDate = extractXmlValue(itemXml, "pubDate")
    if (title && link) {
      items.push({
        title: decodeHtmlEntities(title),
        link,
        contentSnippet: description ? decodeHtmlEntities(stripHtml(description)).slice(0, 300) : "",
        isoDate: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
        source,
        category,
      })
    }
  }
  return items
}

function extractXmlValue(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
  const match = xml.match(regex)
  return match ? match[1].trim() : null
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim()
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
}
