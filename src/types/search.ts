export interface SearchResult {
  id: string
  name: string
  type: 'product' | 'category'
  slug: string
  image?: string
  price?: string
  regularPrice?: string
  salePrice?: string
  onSale?: boolean
  discountPercentage?: number
  description?: string
  shortDescription?: string
  sku?: string
  relevanceScore?: number
}

export interface SearchQuery {
  query: string
  limit?: number
  offset?: number
}

export interface SearchResponse {
  products: SearchResult[]
  categories: SearchResult[]
  totalProducts: number
  totalCategories: number
}

export interface VoiceSearchState {
  isSupported: boolean
  isListening: boolean
  isProcessing: boolean
  error: string | null
}

export interface AudioContextState {
  context: AudioContext | null
  oscillator: OscillatorNode | null
  gainNode: GainNode | null
}
