import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import { getAllArticles, getRecentArticles, getCategoriesWithCount } from "@/lib/articles"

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
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <Sidebar recent={recent} categories={categories} />
        </div>
      </div>
    </div>
  )
}
