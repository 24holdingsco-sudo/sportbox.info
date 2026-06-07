import Link from "next/link"
import type { Article } from "@/lib/articles"

export default function FeaturedArticle({ article }: { article: Article }) {
  const date = new Date(article.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 to-slate-800 min-h-[400px] md:min-h-[500px] flex items-end">
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
      <div className="relative z-10 p-6 md:p-8 max-w-2xl">
        <div className="flex items-center gap-2 mb-3">
          <Link
            href={`/${article.category}`}
            className="text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white px-3 py-1 rounded-full"
          >
            {article.category}
          </Link>
          <span className="text-xs text-emerald-300">{date}</span>
        </div>
        <Link href={`/articles/${article.slug}`}>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
            {article.title}
          </h1>
        </Link>
        <p className="mt-3 text-base md:text-lg text-slate-300 line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-4 mt-4 text-sm text-slate-400">
          <span>By {article.author}</span>
          <span>{article.readingTime} min read</span>
        </div>
      </div>
    </div>
  )
}
