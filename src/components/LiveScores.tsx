"use client"

import { useEffect, useState } from "react"
import type { LiveScore } from "@/lib/live-scores"

export default function LiveScores() {
  const [scores, setScores] = useState<LiveScore[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/scores")
      .then((r) => r.json())
      .then((data) => {
        setScores(data.scores?.items || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 animate-pulse">
        <div className="h-5 w-32 bg-slate-700 rounded mb-4" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-slate-700/50 rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  if (scores.length === 0) return null

  return (
    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
      <div className="flex items-center gap-2 mb-4">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <h3 className="font-bold text-white text-lg">Live Scores</h3>
      </div>

      <div className="space-y-2">
        {scores.slice(0, 6).map((score) => (
          <div
            key={score.id}
            className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-700/30 text-sm"
          >
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">{score.homeTeam}</p>
            </div>
            <div className="flex items-center gap-2 px-3">
              <span className="text-white font-bold text-lg">
                {score.homeScore !== null ? score.homeScore : "-"}
              </span>
              <span className="text-slate-500 text-xs">vs</span>
              <span className="text-white font-bold text-lg">
                {score.awayScore !== null ? score.awayScore : "-"}
              </span>
            </div>
            <div className="flex-1 min-w-0 text-right">
              <p className="text-white font-medium truncate">{score.awayTeam}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-center">
        <span className="text-[10px] text-slate-600 uppercase tracking-wider">
          {scores.length} matches &middot; Auto-updates
        </span>
      </div>
    </div>
  )
}
