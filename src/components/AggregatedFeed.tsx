"use client"

import { useState, useEffect } from "react"
import type { AggregatedItem } from "@/lib/rss-aggregator"

export default function AggregatedFeed() {
  const [items, setItems] = useState<AggregatedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("/api/aggregate")
      .then((r) => r.json())
      .then((data) => {
        if (data.items) setItems(data.items)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-slate-800/30 rounded-xl p-5 animate-pulse">
            <div className="h-4 w-20 bg-slate-700 rounded mb-3" />
            <div className="h-5 w-3/4 bg-slate-700 rounded mb-2" />
            <div className="h-4 w-full bg-slate-700/50 rounded" />
          </div>
        ))}
      </div>
    )
  }

  if (error || items.length === 0) return null

  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1 h-6 bg-emerald-400 rounded-full inline-block" />
          News Around the Web
        </h2>
        <span className="text-[10px] text-slate-600 uppercase tracking-wider">Curated by SportBox</span>
      </div>
      <div className="space-y-4">
        {items.slice(0, 8).map((item, i) => {
          const date = new Date(item.isoDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })

          return (
            <article key={`${item.source}-${i}`} className="bg-slate-800/30 border border-slate-700/30 rounded-xl p-5 hover:border-slate-700/60 transition">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500">{item.category}</span>
                <span className="text-[10px] text-slate-600 bg-slate-800 px-2 py-0.5 rounded">{item.source}</span>
                <span className="text-[10px] text-slate-600">{date}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.summary}</p>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href={item.link}
                  target="_blank"
                  rel="nofollow noopener"
                  className="text-xs text-emerald-500 hover:text-emerald-400 font-medium transition"
                >
                  Read full story on {item.source} &rarr;
                </a>
              </div>
            </article>
          )
        })}
      </div>
      <div className="mt-4 text-center">
        <p className="text-[10px] text-slate-700">
          Headlines curated from trusted sports sources. Full stories remain property of respective publishers.
        </p>
      </div>
    </section>
  )
}
