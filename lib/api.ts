import type { Content } from "./types"

// Your TMDB API key
const API_KEY = "f01d160c1fff1b7d3aa300522e0daf00"
const BASE_URL = "https://api.themoviedb.org/3"

export async function fetchTrending(mediaType: "movie" | "tv"): Promise<Content[]> {
  try {
    const response = await fetch(`${BASE_URL}/trending/${mediaType}/week?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.results.map((item: any) => ({
      ...item,
      media_type: mediaType,
    }))
  } catch (error) {
    console.error(`Error fetching trending ${mediaType}:`, error)
    // Fallback to mock data if API fails
    return mediaType === "movie" ? mockTrendingMovies : mockTrendingTVShows
  }
}

export async function searchContent(query: string): Promise<Content[]> {
  try {
    const response = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.results
      .filter((item: any) => item.media_type === "movie" || item.media_type === "tv")
      .map((item: any) => ({
        ...item,
        media_type: item.media_type,
      }))
  } catch (error) {
    console.error("Error searching content:", error)
    // Fallback to filtering mock data if API fails
    const allContent = [...mockTrendingMovies, ...mockTrendingTVShows]
    const lowercaseQuery = query.toLowerCase()

    return allContent.filter(
      (item) => item.title?.toLowerCase().includes(lowercaseQuery) || item.name?.toLowerCase().includes(lowercaseQuery),
    )
  }
}

export async function getMovieDetails(movieId: number): Promise<Content | null> {
  try {
    const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return {
      ...data,
      media_type: "movie",
    }
  } catch (error) {
    console.error("Error fetching movie details:", error)
    return null
  }
}

export async function getTVShowDetails(tvId: number): Promise<Content | null> {
  try {
    const response = await fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return {
      ...data,
      media_type: "tv",
    }
  } catch (error) {
    console.error("Error fetching TV show details:", error)
    return null
  }
}

export async function getTVShowSeasons(tvId: number): Promise<any[]> {
  try {
    const response = await fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.seasons || []
  } catch (error) {
    console.error("Error fetching TV show seasons:", error)
    return []
  }
}

export async function getSeasonDetails(tvId: number, seasonNumber: number): Promise<any> {
  try {
    const response = await fetch(`${BASE_URL}/tv/${tvId}/season/${seasonNumber}?api_key=${API_KEY}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching season details:", error)
    return { episodes: [] }
  }
}

// Mock data kept as fallback
const mockTrendingMovies: Content[] = [
  {
    id: 1,
    title: "Dune: Part Two",
    poster_path: "/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
    backdrop_path: "/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg",
    overview:
      "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.",
    release_date: "2024-02-28",
    media_type: "movie",
    vote_average: 8.1,
  },
  {
    id: 2,
    title: "Godzilla x Kong: The New Empire",
    poster_path: "/bQ2ywkchIiaKLSEaMrcT6e29f91.jpg",
    backdrop_path: "/uUiIGztTrfDhPdAFJPFNk0hYn5p.jpg",
    overview:
      "Following their explosive showdown, Godzilla and Kong must reunite against a colossal undiscovered threat hidden within our world.",
    release_date: "2024-03-27",
    media_type: "movie",
    vote_average: 7.0,
  },
  {
    id: 3,
    title: "Ghostbusters: Frozen Empire",
    poster_path: "/5Cnd6FfxGzBbXbKOxZIU2AZlJDP.jpg",
    backdrop_path: "/4Tz8V8aRim8cFgKEWprSUm8Qi6K.jpg",
    overview:
      "When the discovery of an ancient artifact unleashes an evil force, Ghostbusters new and old must join forces to protect their home.",
    release_date: "2024-03-20",
    media_type: "movie",
    vote_average: 7.3,
  },
  {
    id: 4,
    title: "The Fall Guy",
    poster_path: "/8QRvKG9lVQYUxOXXcSBGQNGj9Uv.jpg",
    backdrop_path: "/4Tz8V8aRim8cFgKEWprSUm8Qi6K.jpg",
    overview: "A stuntman is recruited back into service when a movie's star goes missing.",
    release_date: "2024-04-30",
    media_type: "movie",
    vote_average: 7.1,
  },
]

const mockTrendingTVShows: Content[] = [
  {
    id: 101,
    name: "House of the Dragon",
    poster_path: "/xiB0hsxMpgxpJHgCRbCtJDdQ71A.jpg",
    backdrop_path: "/5Tz8V8aRim8cFgKEWprSUm8Qi6K.jpg",
    overview:
      "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights.",
    first_air_date: "2022-08-21",
    media_type: "tv",
    vote_average: 8.4,
  },
  {
    id: 102,
    name: "The Last of Us",
    poster_path: "/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
    backdrop_path: "/5Tz8V8aRim8cFgKEWprSUm8Qi6K.jpg",
    overview:
      "Twenty years after modern civilization has been destroyed, Joel, a hardened survivor, is hired to smuggle Ellie, a 14-year-old girl, out of an oppressive quarantine zone.",
    first_air_date: "2023-01-15",
    media_type: "tv",
    vote_average: 8.7,
  },
]
