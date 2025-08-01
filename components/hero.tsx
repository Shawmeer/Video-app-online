"use client"

import { Play } from "lucide-react"
import type { Content } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface HeroProps {
  content: Content | null
  onPlay?: () => void
}

export default function Hero({ content, onPlay }: HeroProps) {
  if (!content) return null

  const title = content.title || content.name || ""
  const overview = content.overview || ""
  const backdropPath = content.backdrop_path
    ? `https://image.tmdb.org/t/p/original${content.backdrop_path}`
    : "/placeholder.svg?height=1080&width=1920"

  return (
    <div className="relative h-[70vh] min-h-[500px] w-full">
      {/* Backdrop image */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backdropPath})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative h-full flex flex-col justify-end pb-16 pt-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{title}</h1>
          <p className="text-gray-300 text-lg mb-6 line-clamp-3">{overview}</p>
          <Button
            onClick={onPlay}
            className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded flex items-center gap-2"
          >
            <Play size={20} />
            Play Now
          </Button>
        </div>
      </div>
    </div>
  )
}
