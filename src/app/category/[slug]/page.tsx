import Link from "next/link"
import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import { getAllArticles, getRecentArticles, getCategoriesWithCount } from "@/lib/articles"
import { CATEGORIES } from "@/lib/constants"
import type { Metadata } from "next"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const cat = CATEGORIES.find((c) => c.slug === slug)
  if (!cat) return { title: "Category Not Found" }
  return {
    title: `${cat.name} News - Latest Updates | SportBox`,
    description: cat.description,
  }
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }))
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cat = CATEGORIES.find((c) => c.slug === slug)
  if (!cat) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Category Not Found</h1>
        <p className="text-slate-400 mb-8">The sports category you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="text-emerald-400 hover:text-emerald-300 font-medium">Go Home</Link>
      </div>
    )
  }

  const articles = getAllArticles().filter((a) => a.category === slug)
  const recent = getRecentArticles(10)
  const categories = getCategoriesWithCount()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">{cat.name} News</h1>
        <p className="text-slate-400">{cat.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {articles.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/30 rounded-xl">
              <p className="text-slate-500">No articles yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-1">
          <Sidebar recent={recent} categories={categories} />
        </div>
      </div>
    </div>
  )
}
