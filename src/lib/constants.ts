export const SITE_NAME = "SportBox"
export const SITE_TITLE = "SportBox - Latest Sports News & Updates"
export const SITE_DESCRIPTION = "Get the hottest sports updates, live scores, breaking news, and in-depth analysis from the world of football and beyond."
export const SITE_URL = "https://sportbox.info"
export const SITE_LOGO = `${SITE_URL}/images/sportbox-logo.png`

export const CATEGORIES = [
  { slug: "football", name: "Football", description: "Latest football news, transfers, and match analysis" },
  { slug: "basketball", name: "Basketball", description: "NBA and global basketball coverage" },
  { slug: "tennis", name: "Tennis", description: "Grand Slam and ATP/WTA tour updates" },
  { slug: "cricket", name: "Cricket", description: "International cricket and league news" },
  { slug: "mma", name: "MMA", description: "UFC and mixed martial arts coverage" },
  { slug: "formula1", name: "Formula 1", description: "F1 racing news and standings" },
] as const

export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/sportbox",
  facebook: "https://facebook.com/sportbox",
  instagram: "https://instagram.com/sportbox",
  youtube: "https://youtube.com/@sportbox",
} as const
