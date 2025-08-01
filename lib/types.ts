export interface Content {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  release_date?: string
  first_air_date?: string
  media_type: "movie" | "tv"
  vote_average?: number
  genre_ids?: number[]
}
