import Link from "next/link"
import FeaturedArticle from "@/components/FeaturedArticle"
import ArticleCard from "@/components/ArticleCard"
import Sidebar from "@/components/Sidebar"
import LiveScores from "@/components/LiveScores"
import AggregatedFeed from "@/components/AggregatedFeed"
import { getFeaturedArticles, getRecentArticles, getCategoriesWithCount, getArticlesByCategory } from "@/lib/articles"
import { webSiteStructuredData, organizationStructuredData } from "@/lib/seo"

export const revalidate = 300

export default function HomePage() {
  const featured = getFeaturedArticles(3)
  const recent = getRecentArticles(6)
  const categories = getCategoriesWithCount()
  const footballArticles = getArticlesByCategory("football", 4)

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
              <AggregatedFeed />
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
