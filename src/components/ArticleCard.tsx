import Link from "next/link"
import type { Article } from "@/lib/articles"

type Size = "sm" | "md" | "lg"

export default function ArticleCard({ article, size = "md" }: { article: Article; size?: Size }) {
  const date = new Date(article.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  const sizeClasses: Record<Size, string> = {
    sm: "flex gap-3",
    md: "flex flex-col",
    lg: "flex flex-col md:flex-row gap-6",
  }

  const imageSizes: Record<Size, string> = {
    sm: "w-20 h-20 shrink-0",
    md: "w-full aspect-video",
    lg: "w-full md:w-72 h-48 shrink-0",
  }

  const titleSizes: Record<Size, string> = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl md:text-3xl",
  }

  return (
    <article className={`group ${sizeClasses[size]}`}>
      <Link href={`/articles/${article.slug}`} className={`block overflow-hidden rounded-lg bg-slate-800 ${imageSizes[size]}`}>
        <div className={`w-full h-full bg-gradient-to-br from-emerald-600 to-slate-700 flex items-center justify-center text-white text-4xl ${size === "sm" ? "text-xl" : ""}`}>
          ⚽
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Link
            href={`/${article.category}`}
            className="text-xs font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300"
          >
            {article.category}
          </Link>
          {article.featured && size !== "sm" && (
            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-medium">
              Featured
            </span>
          )}
        </div>
        <Link href={`/articles/${article.slug}`}>
          <h2 className={`${titleSizes[size]} font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2`}>
            {article.title}
          </h2>
        </Link>
        {size !== "sm" && (
          <p className="mt-1 text-sm text-slate-400 line-clamp-2">{article.excerpt}</p>
        )}
        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
          <span>{date}</span>
          <span>{article.readingTime} min read</span>
          <span>{article.author}</span>
        </div>
      </div>
    </article>
  )
}
