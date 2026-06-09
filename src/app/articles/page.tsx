import Link from "next/link"
import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import { getAllArticles, getRecentArticles, getCategoriesWithCount } from "@/lib/articles"
import { getCachedAggregated } from "@/lib/content-pipeline"
import type { AggregatedItem } from "@/lib/rss-aggregator"

export const revalidate = 300

function AggregatedCard({ item }: { item: AggregatedItem }) {
  const date = new Date(item.isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer" className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 block">
      <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-emerald-600/30 to-slate-700/50 flex items-center justify-center text-4xl mb-4">⚽</div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{item.category}</span>
        <span className="text-[10px] text-slate-600 bg-slate-800 px-2 py-0.5 rounded-full">{item.source}</span>
      </div>
      <h2 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">{item.title}</h2>
      <p className="mt-1 text-sm text-slate-400 line-clamp-2">{item.contentSnippet}</p>
      <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
        <span>{date}</span>
      </div>
    </a>
  )
}

export default function ArticlesPage() {
  const articles = getAllArticles()
  const aggregated = getCachedAggregated().slice(0, 8)
  const recent = getRecentArticles(10)
  const categories = getCategoriesWithCount()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-white">All Sports News</h1>
        <span className="text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full">{articles.length + aggregated.length} articles</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {articles.length > 0 && (
            <>
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-emerald-400 rounded-full inline-block" />
                From SportBox
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </>
          )}

          {aggregated.length > 0 && (
            <>
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-emerald-400 rounded-full inline-block" />
                Around the Web
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aggregated.map((item, i) => (
                  <AggregatedCard key={`ag-${i}`} item={item} />
                ))}
              </div>
            </>
          )}

          {articles.length === 0 && aggregated.length === 0 && (
            <div className="text-center py-16 bg-slate-800/30 rounded-xl">
              <p className="text-slate-500">No articles yet. Check back soon!</p>
            </div>
          )}
        </div>
        <div className="lg:col-span-1">
          <Sidebar recent={recent} categories={categories} />
        </div>
      </div>
    </div>
  )
}
