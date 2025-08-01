"use client"

import { useState, useEffect } from "react"
import { getSeasonDetails, getTVShowSeasons } from "@/lib/api"
import type { Content } from "@/lib/types"
import { Button } from "@/components/ui/button"

interface EpisodePickerProps {
  content: Content
  onPlay: (season: number, episode: number) => void
  onClose: () => void
}

interface Season {
  id: number
  name: string
  season_number: number
  episode_count: number
}

interface Episode {
  id: number
  name: string
  episode_number: number
  overview: string
  still_path: string | null
}

export default function EpisodePicker({ content, onPlay, onClose }: EpisodePickerProps) {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [selectedSeason, setSelectedSeason] = useState(1)
  const [selectedEpisode, setSelectedEpisode] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSeasons = async () => {
      try {
        const seasonsData = await getTVShowSeasons(content.id)
        const validSeasons = seasonsData.filter((season) => season.season_number > 0)
        setSeasons(validSeasons)

        if (validSeasons.length > 0) {
          setSelectedSeason(validSeasons[0].season_number)
          loadEpisodes(validSeasons[0].season_number)
        }
      } catch (error) {
        console.error("Error loading seasons:", error)
      } finally {
        setLoading(false)
      }
    }

    loadSeasons()
  }, [content.id])

  const loadEpisodes = async (seasonNumber: number) => {
    try {
      const seasonData = await getSeasonDetails(content.id, seasonNumber)
      setEpisodes(seasonData.episodes || [])
      setSelectedEpisode(1)
    } catch (error) {
      console.error("Error loading episodes:", error)
      setEpisodes([])
    }
  }

  const handleSeasonChange = (seasonNumber: number) => {
    setSelectedSeason(seasonNumber)
    loadEpisodes(seasonNumber)
  }

  const handlePlay = () => {
    onPlay(selectedSeason, selectedEpisode)
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto slide-up">
        <h3 className="text-xl font-bold mb-4">{content.title || content.name}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Season</label>
            <select
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2"
              value={selectedSeason}
              onChange={(e) => handleSeasonChange(Number.parseInt(e.target.value))}
            >
              {seasons.map((season) => (
                <option key={season.id} value={season.season_number}>
                  {season.name} ({season.episode_count} episodes)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Episode</label>
            <select
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2"
              value={selectedEpisode}
              onChange={(e) => setSelectedEpisode(Number.parseInt(e.target.value))}
            >
              {episodes.map((episode) => (
                <option key={episode.id} value={episode.episode_number}>
                  Episode {episode.episode_number}: {episode.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {episodes.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium mb-2">
              Episode {selectedEpisode}: {episodes.find((ep) => ep.episode_number === selectedEpisode)?.name}
            </h4>
            <p className="text-gray-400 text-sm">
              {episodes.find((ep) => ep.episode_number === selectedEpisode)?.overview}
            </p>
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-primary hover:bg-red-700" onClick={handlePlay} disabled={episodes.length === 0}>
            Play Episode
          </Button>
        </div>
      </div>
    </div>
  )
}
