"use client"

import { useState, useEffect } from "react"

export default function PakistanRotatingPage() {
  const [page, setPage] = useState(0)

  const pages = [
    {
      title: "🇵🇰 Pakistan",
      desc: "Pakistan ek khoobsurat mulk hai jisme pahaad, darya aur sabz zameen hai.",
    },
    {
      title: "🏔 Northern Areas",
      desc: "Hunza, Skardu aur Gilgit duniya ke sabse khoobsurat mountains aur valleys ka ghar hain.",
    },
    {
      title: "🌆 Cities of Pakistan",
      desc: "Karachi, Lahore, Islamabad aur Peshawar apni culture aur zindagi ke liye mashhoor hain.",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setPage((prev) => (prev + 1) % pages.length)
    }, 4000) // har 4 second me change
    return () => clearInterval(interval)
  }, [pages.length])

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-700 via-emerald-600 to-teal-800 text-white">
      <div className="text-center w-[90%] md:w-[60%] p-10 rounded-2xl bg-black/30 backdrop-blur border border-white/20 shadow-2xl animate-rotate">
        <h1 className="text-5xl font-extrabold mb-6">{pages[page].title}</h1>
        <p className="text-lg leading-relaxed opacity-90">{pages[page].desc}</p>
      </div>
    </main>
  )
}
