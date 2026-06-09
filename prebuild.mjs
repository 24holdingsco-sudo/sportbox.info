import { execSync } from "child_process"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function main() {
  console.log("SportBox Prebuild: Fetching latest sports content...")

  const cacheDir = path.join(__dirname, ".cache")
  if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true })
  }

  const feeds = [
    { url: "https://feeds.bbci.co.uk/sport/football/rss.xml", source: "BBC Sport", category: "football" },
    { url: "https://feeds.bbci.co.uk/sport/tennis/rss.xml", source: "BBC Sport", category: "tennis" },
    { url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml", source: "BBC Sport", category: "cricket" },
    { url: "https://www.theguardian.com/football/rss", source: "The Guardian", category: "football" },
    { url: "https://www.skysports.com/rss/11095", source: "Sky Sports", category: "football" },
    { url: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news/rss", source: "ESPN", category: "basketball" },
    { url: "https://feeds.bbci.co.uk/sport/formula1/rss.xml", source: "BBC Sport", category: "formula1" },
  ]

  const allItems = []

  for (const feed of feeds) {
    try {
      const res = await fetch(feed.url, {
        signal: AbortSignal.timeout(8000),
        headers: { "User-Agent": "Mozilla/5.0 (compatible; SportBox/1.0)" },
      })
      const xml = await res.text()

      const itemRegex = /<item>([\s\S]*?)<\/item>/gi
      let match
      while ((match = itemRegex.exec(xml)) !== null) {
        function extract(tag) {
          const r = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i")
          const m = match[1].match(r)
          if (!m) return ""
          let v = m[1].trim()
          if (v.startsWith("<![CDATA[")) v = v.replace("<![CDATA[", "").replace("]]>", "")
          return v
        }

        const title = extract("title")
        const link = extract("link")
        const desc = extract("description")
        const pubDate = extract("pubDate")

        if (title && link) {
          const cleanTitle = title.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'")
          const rawDesc = desc ? desc.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""
          const summary = rawDesc.slice(0, 200)

          allItems.push({
            title: cleanTitle,
            link: link.startsWith("http") ? link : `https://${link}`,
            summary: summary || `Latest sports news update from ${feed.source}. Click to read the full story.`,
            isoDate: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
            source: feed.source,
            category: feed.category,
            image: "",
          })
        }
      }
      console.log("  OK " + feed.source + " (" + feed.category + ")")
    } catch {
      console.log("  FAIL " + feed.source + " (" + feed.category + ") - skipped")
    }
  }

  const seen = new Set()
  const deduped = allItems
    .filter(function (item) {
      const key = item.title.toLowerCase().slice(0, 60)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort(function (a, b) {
      return new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()
    })

  fs.writeFileSync(path.join(cacheDir, "aggregated.json"), JSON.stringify(deduped, null, 2))
  console.log("\nCached " + deduped.length + " articles from " + feeds.length + " feeds\n")

  execSync("npx next build", { stdio: "inherit", cwd: __dirname })
}

main().catch(function (err) {
  console.error("Prebuild failed:", err)
  process.exit(1)
})
