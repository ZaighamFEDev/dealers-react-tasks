import { createContext, useContext, useMemo, useState } from 'react'

const ListingFiltersContext = createContext(null)

export function ListingFiltersProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name-asc')

  const value = useMemo(
    () => ({ searchQuery, setSearchQuery, sortBy, setSortBy }),
    [searchQuery, sortBy],
  )

  return (
    <ListingFiltersContext.Provider value={value}>
      {children}
    </ListingFiltersContext.Provider>
  )
}

export function useListingFilters() {
  const ctx = useContext(ListingFiltersContext)
  if (!ctx) {
    throw new Error('useListingFilters must be used within ListingFiltersProvider')
  }
  return ctx
}
