import Link from "next/link"
import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import AggregatedFeed from "@/components/AggregatedFeed"
import { getAllArticles, getRecentArticles, getCategoriesWithCount } from "@/lib/articles"

export const revalidate = 300

export default function ArticlesPage() {
  const articles = getAllArticles()
  const recent = getRecentArticles(10)
  const categories = getCategoriesWithCount()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-white">All Sports News</h1>
        <span className="text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full">{articles.length} articles</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          {articles.length > 0 && (
            <>
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-emerald-400 rounded-full inline-block" />
                From SportBox
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </>
          )}

          <AggregatedFeed />

          {articles.length === 0 && (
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
