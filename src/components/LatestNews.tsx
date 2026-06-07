import ArticleCard from "./ArticleCard"
import type { Article } from "@/lib/articles"

export default function LatestNews({ articles }: { articles: Article[] }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Latest News</h2>
        <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full">Just now</span>
      </div>
      <div className="grid gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} size="sm" />
        ))}
      </div>
    </section>
  )
}
