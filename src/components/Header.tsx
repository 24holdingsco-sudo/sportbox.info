import Link from "next/link"
import { SITE_NAME, CATEGORIES } from "@/lib/constants"

export default function Header() {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight hover:text-emerald-400 transition-colors">
            <span className="text-emerald-400">⚡</span>
            {SITE_NAME}
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors uppercase tracking-wider"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/articles"
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors uppercase tracking-wider"
            >
              All News
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/search"
              className="p-2 text-slate-300 hover:text-emerald-400 transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>
            <button className="md:hidden p-2 text-slate-300 hover:text-emerald-400" aria-label="Menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
