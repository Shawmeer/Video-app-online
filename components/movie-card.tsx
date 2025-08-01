"use client"

import Image from "next/image"
import type { Content } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface MovieCardProps {
  content: Content
  onClick: () => void
}

export default function MovieCard({ content, onClick }: MovieCardProps) {
  const title = content.title || content.name || "Unknown Title"
  const posterPath = content.poster_path
    ? `https://image.tmdb.org/t/p/w500${content.poster_path}`
    : "/placeholder.svg?height=750&width=500"

  const mediaType = content.media_type || (content.first_air_date ? "tv" : "movie")
  const year = content.release_date
    ? new Date(content.release_date).getFullYear()
    : content.first_air_date
      ? new Date(content.first_air_date).getFullYear()
      : null

  return (
    <div className="movie-card relative rounded-lg overflow-hidden cursor-pointer" onClick={onClick}>
      <div className="aspect-[2/3] relative">
        <Image
          src={posterPath || "/placeholder.svg"}
          alt={title}
          fill
          sizes="(max-width: 640px) 160px, (max-width: 1024px) 180px, 200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="text-sm font-medium line-clamp-2">{title}</h3>
            <div className="flex items-center justify-between mt-1">
              {year && <span className="text-xs text-gray-300">{year}</span>}
              <Badge variant="outline" className="text-xs bg-primary bg-opacity-80 border-none">
                {mediaType === "tv" ? "TV" : "Movie"}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
