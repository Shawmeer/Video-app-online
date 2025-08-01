"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import MovieGrid from "@/components/movie-grid"
import VideoPlayer from "@/components/video-player"
import { fetchTrending, searchContent } from "@/lib/api"
import type { Content } from "@/lib/types"
import Hero from "@/components/hero"
import EpisodePicker from "@/components/episode-picker"

export default function Home() {
  const [trendingMovies, setTrendingMovies] = useState<Content[]>([])
  const [trendingTVShows, setTrendingTVShows] = useState<Content[]>([])
  const [searchResults, setSearchResults] = useState<Content[]>([])
  const [selectedContent, setSelectedContent] = useState<Content | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showPlayer, setShowPlayer] = useState(false)
  const [selectedSeason, setSelectedSeason] = useState(1)
  const [selectedEpisode, setSelectedEpisode] = useState(1)

  useEffect(() => {
    const loadInitialContent = async () => {
      try {
        const movies = await fetchTrending("movie")
        const tvShows = await fetchTrending("tv")

        setTrendingMovies(movies)
        setTrendingTVShows(tvShows)
        setIsLoading(false)
      } catch (error) {
        console.error("Failed to fetch trending content:", error)
        setIsLoading(false)
      }
    }

    loadInitialContent()
  }, [])

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.trim() === "") {
      setSearchResults([])
      return
    }

    try {
      const results = await searchContent(query)
      setSearchResults(results)
    } catch (error) {
      console.error("Search failed:", error)
    }
  }

  const handleContentSelect = (content: Content) => {
    setSelectedContent(content)
    if (content.media_type === "movie") {
      setShowPlayer(true)
    } else {
      // For TV shows, show the season/episode picker first
      setShowPlayer(false)
      setSelectedSeason(1)
      setSelectedEpisode(1)
    }
  }

  const handlePlayEpisode = () => {
    setShowPlayer(true)
  }

  const handleClosePlayer = () => {
    setShowPlayer(false)
    setSelectedContent(null)
  }

  return (
    <main className="min-h-screen bg-black">
      <Navbar onSearch={handleSearch} />

      {!searchQuery && (
        <Hero
          content={trendingMovies[0] || null}
          onPlay={trendingMovies[0] ? () => handleContentSelect(trendingMovies[0]) : undefined}
        />
      )}

      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            {searchQuery ? (
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4">Search Results for "{searchQuery}"</h2>
                {searchResults.length > 0 ? (
                  <MovieGrid content={searchResults} onSelect={handleContentSelect} />
                ) : (
                  <p className="text-gray-400">No results found. Try a different search term.</p>
                )}
              </div>
            ) : (
              <>
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Trending Movies</h2>
                  <MovieGrid content={trendingMovies} onSelect={handleContentSelect} />
                </div>
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-4">Trending TV Shows</h2>
                  <MovieGrid content={trendingTVShows} onSelect={handleContentSelect} />
                </div>
              </>
            )}
          </>
        )}
      </div>

      {selectedContent && !showPlayer && selectedContent.media_type === "tv" && (
        <EpisodePicker
          content={selectedContent}
          onPlay={(season, episode) => {
            setSelectedSeason(season)
            setSelectedEpisode(episode)
            setShowPlayer(true)
          }}
          onClose={() => setSelectedContent(null)}
        />
      )}

      {showPlayer && selectedContent && (
        <VideoPlayer
          content={selectedContent}
          season={selectedSeason}
          episode={selectedEpisode}
          onClose={handleClosePlayer}
        />
      )}
    </main>
  )
}
