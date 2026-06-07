import { getAllArticles } from "@/lib/articles"
import { CATEGORIES, SITE_URL } from "@/lib/constants"

export default async function sitemap() {
  const articles = getAllArticles()

  const staticPages = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "hourly" as const, priority: 1 },
    { url: `${SITE_URL}/articles`, lastModified: new Date(), changeFrequency: "hourly" as const, priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 },
  ]

  const categoryPages = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "hourly" as const,
    priority: 0.8,
  }))

  const articlePages = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...categoryPages, ...articlePages]
}
