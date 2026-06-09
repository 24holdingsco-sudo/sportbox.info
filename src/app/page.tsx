import Link from "next/link"
import FeaturedArticle from "@/components/FeaturedArticle"
import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import LiveScores from "@/components/LiveScores"
import { getFeaturedArticles, getRecentArticles, getCategoriesWithCount, getArticlesByCategory } from "@/lib/articles"
import { getCachedAggregated } from "@/lib/content-pipeline"
import { webSiteStructuredData, organizationStructuredData } from "@/lib/seo"
import type { AggregatedItem } from "@/lib/rss-aggregator"

export const revalidate = 300

function AggregatedCard({ item }: { item: AggregatedItem }) {
  const date = new Date(item.isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer" className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 block">
      <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-emerald-600/30 to-slate-700/50 flex items-center justify-center text-4xl mb-4">⚽</div>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{item.category}</span>
        <span className="text-[10px] text-slate-600 bg-slate-800 px-2 py-0.5 rounded-full">{item.source}</span>
      </div>
      <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">{item.title}</h3>
      <p className="mt-1 text-sm text-slate-400 line-clamp-2">{item.contentSnippet}</p>
      <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
        <span>{date}</span>
      </div>
    </a>
  )
}

export default function HomePage() {
  const featured = getFeaturedArticles(3)
  const recent = getRecentArticles(6)
  const categories = getCategoriesWithCount()
  const footballArticles = getArticlesByCategory("football", 4)
  const aggregated = getCachedAggregated().slice(0, 4)

  const jsonLd = [webSiteStructuredData(), organizationStructuredData()]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-7xl mx-auto px-4 py-6">
        {featured.length > 0 && (
          <section className="mb-10">
            <FeaturedArticle article={featured[0]} />
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-10">
            <LiveScores />

            {featured.length > 1 && (
              <section>
                <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                  <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
                  Top Stories
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {featured.slice(1).map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </section>
            )}

            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
                  Latest from Around the Web
                </h2>
                <Link href="/articles" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
                  View All &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {aggregated.map((item, i) => (
                  <AggregatedCard key={`${item.source}-${i}`} item={item} />
                ))}
              </div>
            </section>

            {footballArticles.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
                    Football
                  </h2>
                  <Link href="/football" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
                    View All &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {footballArticles.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </section>
            )}

            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
                  Latest News
                </h2>
                <Link href="/articles" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
                  View All &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {recent.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <Sidebar recent={recent} categories={categories} />
          </div>
        </div>
      </div>
    </>
  )
}
