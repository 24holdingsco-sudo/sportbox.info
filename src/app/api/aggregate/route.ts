import { NextResponse } from "next/server"
import { getAggregatedContent } from "@/lib/content-pipeline"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const items = await getAggregatedContent(true)
    return NextResponse.json({
      count: items.length,
      sources: [...new Set(items.map((i) => i.source))],
      items: items.slice(0, 30),
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch feeds" }, { status: 500 })
  }
}
