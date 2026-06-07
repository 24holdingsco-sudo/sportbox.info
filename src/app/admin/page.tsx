import Link from "next/link"
import { getAllArticles, getCategoriesWithCount } from "@/lib/articles"

export default function AdminDashboard() {
  const articles = getAllArticles()
  const categories = getCategoriesWithCount()

  const stats = [
    { label: "Total Articles", value: articles.length },
    { label: "Categories", value: categories.length },
    { label: "Featured", value: articles.filter((a) => a.featured).length },
    { label: "Published Today", value: articles.filter((a) => {
      const today = new Date()
      const articleDate = new Date(a.date)
      return articleDate.toDateString() === today.toDateString()
    }).length },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <Link
          href="/admin/articles/new"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 transition-colors"
        >
          New Article
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-800 rounded-xl p-5 border border-slate-700">
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-700">
          <h2 className="font-bold text-white">Recent Articles</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-left border-b border-slate-700">
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.slice(0, 10).map((article) => (
                <tr key={article.slug} className="border-b border-slate-700/50 text-slate-300">
                  <td className="px-5 py-3 font-medium text-white">{article.title}</td>
                  <td className="px-5 py-3 capitalize">{article.category}</td>
                  <td className="px-5 py-3 text-slate-500">{new Date(article.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    {article.featured ? (
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">Featured</span>
                    ) : (
                      <span className="text-xs bg-slate-700 text-slate-400 px-2 py-1 rounded-full">Published</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <Link href={`/admin/articles/${article.slug}/edit`} className="text-emerald-400 hover:text-emerald-300">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
