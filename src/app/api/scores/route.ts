import { NextResponse } from "next/server"
import { getAggregatedContent } from "@/lib/content-pipeline"
import { fetchLiveScores } from "@/lib/live-scores"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const [news, scores] = await Promise.all([
      getAggregatedContent(true),
      fetchLiveScores(),
    ])

    return NextResponse.json({
      news: { count: news.length, items: news.slice(0, 20) },
      scores: { count: scores.length, items: scores },
      updatedAt: new Date().toISOString(),
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 })
  }
}
