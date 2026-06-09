import Link from "next/link"
import type { Metadata } from "next"
import { searchContent, type ContentItem } from "@/lib/content-pipeline"

export const metadata: Metadata = {
  title: "Search Sports News",
  description: "Search through thousands of sports articles on SportBox.",
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const query = q || ""
  const results: ContentItem[] = query ? searchContent(query) : []

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Search Sports News</h1>
      <form method="GET" className="mb-8">
        <div className="relative">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search articles, teams, players..."
            className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {query && (
        <div className="mb-4 text-sm text-slate-400">
          {results.length === 0
            ? `No results found for "${query}"`
            : `Found ${results.length} result${results.length === 1 ? "" : "s"} for "${query}"`}
        </div>
      )}

      <div className="space-y-4">
        {results.slice(0, 30).map((item, i) => {
          const isAggregated = "_type" in item && item._type === "aggregated"
          const itemAny = item as any
          const date = isAggregated
            ? new Date(itemAny.isoDate || itemAny.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
            : new Date(itemAny.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })

          const href = isAggregated ? undefined : `/articles/${itemAny.slug}`
          const category = itemAny.category || "sports"
          const excerpt = itemAny.excerpt || itemAny.summary || ""

          return (
            <div
              key={i}
              className="block bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 hover:border-emerald-500/30 transition group"
            >
              {isAggregated ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{category}</span>
                    <span className="text-[10px] text-slate-500">{date}</span>
                    <span className="text-[10px] bg-slate-700 text-slate-400 px-2 py-0.5 rounded-full">{itemAny.source}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-400 line-clamp-2">{excerpt}</p>
                </>
              ) : (
                <a href={href} className="block">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{category}</span>
                    <span className="text-[10px] text-slate-500">{date}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-400 line-clamp-2">{excerpt}</p>
                </a>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
