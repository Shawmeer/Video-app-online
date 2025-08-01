"use client"

import { X } from "lucide-react"
import type { Content } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface VideoPlayerProps {
  content: Content
  season?: number
  episode?: number
  onClose: () => void
}

export default function VideoPlayer({ content, season = 1, episode = 1, onClose }: VideoPlayerProps) {
  const title = content.title || content.name || "Unknown Title"
  const mediaType = content.media_type || (content.first_air_date ? "tv" : "movie")

  let embedUrl = ""
  if (mediaType === "movie") {
    embedUrl = `https://vidsrc.to/embed/movie/${content.id}`
  } else {
    embedUrl = `https://vidsrc.to/embed/tv/${content.id}/${season}/${episode}`
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col z-50 fade-in">
      <div className="flex items-center justify-between p-4">
        <h2 className="text-xl font-bold">
          {title}
          {mediaType === "tv" && ` - S${season}:E${episode}`}
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:text-primary">
          <X size={24} />
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl aspect-video bg-black">
          <iframe
            src={embedUrl}
            className="w-full h-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
      </div>
    </div>
  )
}
