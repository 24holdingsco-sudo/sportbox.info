import { SITE_NAME, SITE_URL, SITE_LOGO, SITE_DESCRIPTION } from "./constants"

export function newsArticleStructuredData(article: {
  title: string
  date: string
  excerpt: string
  image?: string
  author?: string
  category?: string
  slug: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.date,
    dateModified: article.date,
    description: article.excerpt,
    image: article.image || SITE_LOGO,
    author: {
      "@type": "Person",
      name: article.author || "SportBox Staff",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: SITE_LOGO,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/articles/${article.slug}`,
    },
    articleSection: article.category || "Sports",
  }
}

export function webSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function organizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: SITE_LOGO,
    sameAs: [
      "https://twitter.com/sportbox",
      "https://facebook.com/sportbox",
      "https://instagram.com/sportbox",
      "https://youtube.com/@sportbox",
    ],
  }
}

export function breadcrumbStructuredData(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
