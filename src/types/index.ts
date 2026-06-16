export type CharacterKey = 'imperial' | 'dirigentin' | 'spion' | 'burger'
export type PuzzleType = 'logic' | 'math' | 'music' | 'spatial'
export type Difficulty = 1 | 2 | 3
export type Lang = 'de' | 'en' | 'es'

export interface Route {
  id: string
  character: CharacterKey
  difficulty: Difficulty
  duration_min: number
  distance_km: number
  color_theme: string
  name: { de: string; en: string; es: string }
  stops?: Stop[]
}

export interface Stop {
  id: string
  route_id: string
  order_num: number
  lat: number
  lng: number
  name: { de: string; en: string; es: string }
  history: { de: string; en: string; es: string }
  partner_id?: string | null
  puzzle?: Puzzle
  is_unlocked?: boolean
}

export interface Puzzle {
  id: string
  stop_id: string
  type: PuzzleType
  difficulty: Difficulty
  question: { de: string; en: string; es: string }
  hint: { de: string; en: string; es: string }
  answer_hash: string
}

export interface Partner {
  id: string
  name: string
  type: 'cafe' | 'bookshop' | 'wine' | 'music' | 'gallery' | 'other'
  lat: number
  lng: number
  address: string
  offer?: { de: string; en: string; es: string }
}

export interface UserProgress {
  route_id: string
  stops_done: string[]
  hints_used: number
  started_at: string
  completed_at?: string
}

export interface AppState {
  lang: Lang
  activeRoute?: Route
  progress: Record<string, UserProgress>
}
