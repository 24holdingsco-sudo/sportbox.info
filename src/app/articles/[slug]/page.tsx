import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getArticleBySlug, getRelatedArticles, getAllSlugs } from "@/lib/articles"
import { newsArticleStructuredData, breadcrumbStructuredData } from "@/lib/seo"
import { SITE_URL } from "@/lib/constants"

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: "Article Not Found" }
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const related = getRelatedArticles(article)
  const date = new Date(article.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const jsonLd = [
    newsArticleStructuredData(article),
    breadcrumbStructuredData([
      { name: "Home", url: SITE_URL },
      { name: article.category.charAt(0).toUpperCase() + article.category.slice(1), url: `${SITE_URL}/${article.category}` },
      { name: article.title, url: `${SITE_URL}/articles/${article.slug}` },
    ]),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article className="lg:col-span-2">
            <div className="flex items-center gap-3 text-sm text-slate-400 mb-4">
              <Link href="/" className="hover:text-emerald-400">Home</Link>
              <span>/</span>
              <Link href={`/${article.category}`} className="hover:text-emerald-400 capitalize">{article.category}</Link>
              <span>/</span>
              <span className="text-slate-500 truncate">{article.title}</span>
            </div>

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <Link
                  href={`/${article.category}`}
                  className="text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full"
                >
                  {article.category}
                </Link>
                <span className="text-sm text-slate-500">{article.readingTime} min read</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                {article.title}
              </h1>
              <p className="text-lg text-slate-400 mb-4">{article.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span>By <strong className="text-slate-300">{article.author}</strong></span>
                <span>{date}</span>
              </div>
            </div>

            <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-emerald-600 to-slate-700 flex items-center justify-center text-6xl mb-8">
              ⚽
            </div>

            <div className="prose prose-invert max-w-none">
              {article.content.split("\n").map((line, i) => {
                if (line.startsWith("## ")) {
                  return <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4">{line.slice(3)}</h2>
                }
                if (line.startsWith("### ")) {
                  return <h3 key={i} className="text-xl font-bold text-white mt-6 mb-3">{line.slice(4)}</h3>
                }
                if (line.trim() === "") return <br key={i} />
                return <p key={i} className="text-slate-300 leading-relaxed mb-4">{line}</p>
              })}
            </div>

            {article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-slate-800">
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${tag}`}
                    className="text-xs bg-slate-800 text-slate-400 px-3 py-1.5 rounded-full hover:bg-slate-700 hover:text-emerald-400 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </article>

          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 mb-6">
              <h3 className="font-bold text-white text-lg mb-4">Share</h3>
              <div className="flex gap-3">
                {["Twitter", "Facebook", "WhatsApp"].map((platform) => (
                  <button
                    key={platform}
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-700 text-sm text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
                <h3 className="font-bold text-white text-lg mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {related.map((rel) => {
                    const relDate = new Date(rel.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                    return (
                      <Link key={rel.slug} href={`/articles/${rel.slug}`} className="block group">
                        <h4 className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                          {rel.title}
                        </h4>
                        <span className="text-xs text-slate-500">{relDate} &middot; {rel.readingTime} min read</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
