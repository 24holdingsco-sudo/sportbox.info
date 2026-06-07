import Link from "next/link"
import type { Article } from "@/lib/articles"

export default function Sidebar({ recent, categories }: { recent: Article[]; categories: { slug: string; name: string; count: number }[] }) {
  return (
    <aside className="space-y-8">
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
        <h3 className="font-bold text-white text-lg mb-4">Latest News</h3>
        <div className="space-y-3">
          {recent.slice(0, 5).map((article) => {
            const date = new Date(article.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="block group"
              >
                <div className="flex gap-3">
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-slate-700 flex items-center justify-center text-lg">
                    ⚽
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {article.title}
                    </h4>
                    <span className="text-xs text-slate-500">{date}</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
        <h3 className="font-bold text-white text-lg mb-4">Sports</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-700/50 transition-colors group"
            >
              <span className="text-sm text-slate-300 group-hover:text-emerald-400 transition-colors">{cat.name}</span>
              <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-full">{cat.count}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-xl p-5 text-white">
        <h3 className="font-bold text-lg mb-2">Stay Updated</h3>
        <p className="text-sm text-emerald-100 mb-4">Get the latest sports news delivered to your inbox.</p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Your email"
            className="flex-1 px-3 py-2 rounded-lg bg-white/20 text-white placeholder-emerald-200 text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            className="px-4 py-2 rounded-lg bg-white text-emerald-700 font-semibold text-sm hover:bg-emerald-50 transition-colors"
          >
            Join
          </button>
        </div>
      </div>
    </aside>
  )
}
