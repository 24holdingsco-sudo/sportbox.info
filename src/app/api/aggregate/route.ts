import { NextResponse } from "next/server"
import { fetchRssFeeds } from "@/lib/rss-aggregator"

export async function GET() {
  try {
    const items = await fetchRssFeeds()
    return NextResponse.json({ count: items.length, items: items.slice(0, 20) })
  } catch {
    return NextResponse.json({ error: "Failed to fetch feeds" }, { status: 500 })
  }
}
