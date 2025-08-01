"use client"

import type { Content } from "@/lib/types"
import MovieCard from "@/components/movie-card"

interface MovieGridProps {
  content: Content[]
  onSelect: (content: Content) => void
}

export default function MovieGrid({ content, onSelect }: MovieGridProps) {
  if (!content || content.length === 0) {
    return <div className="text-gray-400">No content available</div>
  }

  return (
    <div className="movie-grid">
      {content.map((item) => (
        <MovieCard key={item.id} content={item} onClick={() => onSelect(item)} />
      ))}
    </div>
  )
}
