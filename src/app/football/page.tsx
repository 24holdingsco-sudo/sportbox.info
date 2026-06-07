import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import { getArticlesByCategory, getRecentArticles, getCategoriesWithCount } from "@/lib/articles"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Football News - Latest Updates, Transfers & Match Analysis",
  description: "Get the latest football news, transfer updates, match analysis, and highlights from leagues around the world.",
  openGraph: {
    title: "Football News - Latest Updates, Transfers & Match Analysis",
    description: "Get the latest football news from around the world.",
  },
}

export default function FootballPage() {
  const articles = getArticlesByCategory("football")
  const recent = getRecentArticles(10)
  const categories = getCategoriesWithCount()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Football News</h1>
        <p className="text-slate-400">Latest transfers, match analysis, and football updates from around the world.</p>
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
