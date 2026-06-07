import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Search Sports News",
  description: "Search through thousands of sports articles on SportBox.",
}

export default function SearchPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Search Sports News</h1>
      <form className="mb-8">
        <div className="relative">
          <input
            type="search"
            name="q"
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
    </div>
  )
}
