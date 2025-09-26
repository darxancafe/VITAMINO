import { create } from 'zustand'
import { SearchResult } from '@/types/search'

export interface SearchState {
  query: string
  results: SearchResult[]
  clickedHistory: SearchResult[] // История кликнутых товаров
  isSearching: boolean
  isVoiceActive: boolean
  showDropdown: boolean
  
  // Actions
  setQuery: (query: string) => void
  setResults: (results: SearchResult[]) => void
  setSearching: (isSearching: boolean) => void
  setVoiceActive: (isVoiceActive: boolean) => void
  setShowDropdown: (show: boolean) => void
  addToClickedHistory: (result: SearchResult) => void // Добавляем кликнутый товар в историю
  clearHistory: () => void
  search: (query: string) => Promise<void>
}

export const useSearchStore = create<SearchState>()((set, get) => ({
  query: '',
  results: [],
  clickedHistory: [], // История кликнутых товаров
  isSearching: false,
  isVoiceActive: false,
  showDropdown: false,

  setQuery: (query: string) => set({ query }),
  
  setResults: (results: SearchResult[]) => set({ results }),
  
  setSearching: (isSearching: boolean) => set({ isSearching }),
  
  setVoiceActive: (isVoiceActive: boolean) => set({ isVoiceActive }),
  
  setShowDropdown: (show: boolean) => set({ showDropdown: show }),
  
  addToClickedHistory: (result: SearchResult) => {
    const { clickedHistory } = get()
    // Удаляем дубликаты и добавляем в начало, оставляем только 5 последних
    const newHistory = [
      result, 
      ...clickedHistory.filter(item => item.id !== result.id)
    ].slice(0, 5)
    set({ clickedHistory: newHistory })
  },
  
  clearHistory: () => set({ clickedHistory: [] }),
  
  search: async (query: string) => {
    if (!query.trim()) {
      set({ results: [], showDropdown: false })
      return
    }

    set({ isSearching: true, showDropdown: true })
    
    try {
      // GraphQL запрос будет выполняться в компоненте
      // Здесь только обновляем состояние
    } catch (error) {
      console.error('Search error:', error)
      set({ results: [] })
    } finally {
      set({ isSearching: false })
    }
  }
}))
