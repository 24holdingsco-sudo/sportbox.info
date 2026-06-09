import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const secret = body.secret || request.headers.get("x-revalidation-secret")

    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ error: "Invalid secret" }, { status: 401 })
    }

    const paths = [
      "/",
      "/articles",
      "/football",
      "/feed.xml",
      "/sitemap.xml",
      ...(body.paths || []),
    ]

    for (const path of paths) {
      revalidatePath(path)
    }

    return NextResponse.json({
      revalidated: true,
      paths,
      timestamp: new Date().toISOString(),
    })
  } catch {
    return NextResponse.json({ error: "Revalidation failed" }, { status: 500 })
  }
}
