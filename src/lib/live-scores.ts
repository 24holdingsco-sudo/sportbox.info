import { SITE_URL } from "./constants"

export type LiveScore = {
  id: string
  sport: string
  league: string
  homeTeam: string
  awayTeam: string
  homeScore: number | null
  awayScore: number | null
  status: string
  time: string
  date: string
}

const SCORE_API_URLS = {
  football: "https://www.thesportsdb.com/api/v1/json/3/latestsoccer.php",
  basketball: "https://www.thesportsdb.com/api/v1/json/3/latestbasketball.php",
}

export async function fetchLiveScores(): Promise<LiveScore[]> {
  try {
    const [football, basketball] = await Promise.allSettled([
      fetchScores(SCORE_API_URLS.football, "football"),
      fetchScores(SCORE_API_URLS.basketball, "basketball"),
    ])

    const scores: LiveScore[] = []
    if (football.status === "fulfilled") scores.push(...football.value)
    if (basketball.status === "fulfilled") scores.push(...basketball.value)
    return scores
  } catch {
    return []
  }
}

async function fetchScores(url: string, sport: string): Promise<LiveScore[]> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(5000),
    headers: { "User-Agent": "SportBox/1.0" },
  })
  const data = await res.json()

  const key = sport === "football" ? "soccer" : Object.keys(data).find((k) => k !== "feeds") || sport
  const events = data[key] || data.events || []
  if (!Array.isArray(events)) return []

  return events.slice(0, 10).map((e: any) => ({
    id: String(e.idEvent || e.id || Math.random()),
    sport,
    league: e.strLeague || e.strSport || sport,
    homeTeam: e.strHomeTeam || e.strTeam1 || "Team A",
    awayTeam: e.strAwayTeam || e.strTeam2 || "Team B",
    homeScore: e.intHomeScore !== null && e.intHomeScore !== undefined ? Number(e.intHomeScore) : null,
    awayScore: e.intAwayScore !== null && e.intAwayScore !== undefined ? Number(e.intAwayScore) : null,
    status: e.strStatus || e.strProgress || (e.intHomeScore !== null ? "FT" : "NS"),
    time: e.strTime || e.strTimestamp || "",
    date: e.dateEvent || e.strDate || new Date().toISOString().split("T")[0],
  }))
}
