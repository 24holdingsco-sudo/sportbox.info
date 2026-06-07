import Link from "next/link"
import { getAllArticles } from "@/lib/articles"

export default function AdminArticlesPage() {
  const articles = getAllArticles()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Manage Articles</h1>
        <Link
          href="/admin/articles/new"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 transition-colors"
        >
          New Article
        </Link>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-slate-400 text-left border-b border-slate-700">
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Author</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Featured</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.slug} className="border-b border-slate-700/50 text-slate-300">
                  <td className="px-5 py-3 font-medium text-white">{article.title}</td>
                  <td className="px-5 py-3 capitalize">{article.category}</td>
                  <td className="px-5 py-3 text-slate-400">{article.author}</td>
                  <td className="px-5 py-3 text-slate-500">{new Date(article.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    {article.featured ? (
                      <span className="text-emerald-400">Yes</span>
                    ) : (
                      <span className="text-slate-600">No</span>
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
