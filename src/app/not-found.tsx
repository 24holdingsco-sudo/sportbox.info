import Link from "next/link"

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="text-8xl mb-6">⚡</div>
      <h1 className="text-5xl font-bold text-white mb-4">404</h1>
      <h2 className="text-xl text-slate-400 mb-8">Page not found</h2>
      <p className="text-slate-500 mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/"
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-500 transition-colors"
        >
          Go Home
        </Link>
        <Link
          href="/articles"
          className="px-6 py-3 bg-slate-800 text-slate-300 rounded-lg font-medium hover:bg-slate-700 transition-colors"
        >
          Browse Articles
        </Link>
      </div>
    </div>
  )
}
