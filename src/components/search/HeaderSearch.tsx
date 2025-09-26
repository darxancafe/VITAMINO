'use client'

import dynamic from 'next/dynamic'

const SearchBar = dynamic(() => import('./SearchBar').then(mod => ({ default: mod.SearchBar })), {
  ssr: false,
  loading: () => (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 animate-pulse">🔍</div>
        <div className="pl-10 pr-20 py-2 border rounded-md bg-gray-50 animate-pulse h-10"></div>
      </div>
    </div>
  )
})

export function HeaderSearch() {
  return <SearchBar placeholder="Поиск витаминов и БАДов..." />
}


