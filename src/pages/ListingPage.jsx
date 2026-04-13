import { useCallback, useEffect, useMemo, useState } from 'react'
import { useListingFilters } from '../context/ListingFiltersContext.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import ProductCard from '../components/ProductCard.jsx'
import ListingToolbar from '../components/listing/ListingToolbar.jsx'
import StatePanel from '../components/ui/StatePanel.jsx'
import Button from '../components/ui/Button.jsx'

const API_BASE = 'https://dummyjson.com/products/category'
const MAX_PRODUCTS = 100
const PAGE_SIZE = 40

/** Garments, shoes & electronics only — real product photos from DummyJSON. */
const CATEGORY_SOURCES = [
  { display: 'Garments', slug: 'mens-shirts' },
  { display: 'Garments', slug: 'womens-dresses' },
  { display: 'Garments', slug: 'tops' },
  { display: 'Garments', slug: 'womens-tops' },
  { display: 'Shoes', slug: 'mens-shoes' },
  { display: 'Shoes', slug: 'womens-shoes' },
  { display: 'Electronics', slug: 'smartphones' },
  { display: 'Electronics', slug: 'laptops' },
  { display: 'Electronics', slug: 'tablets' },
  { display: 'Electronics', slug: 'mobile-accessories' },
]

function normalizeProduct(raw, displayCategory) {
  const image = raw.thumbnail ?? raw.images?.[0] ?? ''
  return {
    id: raw.id,
    title: raw.title,
    price: Number(raw.price),
    image,
    category: displayCategory,
  }
}

async function fetchCategory({ display, slug }) {
  const res = await fetch(`${API_BASE}/${slug}`)
  if (!res.ok) {
    throw new Error(`${slug}: ${res.status}`)
  }
  const data = await res.json()
  const list = data?.products
  if (!Array.isArray(list)) {
    throw new Error(`${slug}: bad shape`)
  }
  return list.map((p) => normalizeProduct(p, display))
}

export default function ListingPage() {
  const { searchQuery, setSearchQuery, sortBy, setSortBy } = useListingFilters()
  const debouncedSearch = useDebounce(searchQuery, 350)

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const settled = await Promise.allSettled(CATEGORY_SOURCES.map((src) => fetchCategory(src)))
      const merged = []
      for (const r of settled) {
        if (r.status === 'fulfilled') {
          merged.push(...r.value)
        }
      }
      if (merged.length === 0) {
        throw new Error('Could not load any categories')
      }
      const seen = new Set()
      const unique = []
      for (const p of merged) {
        if (!seen.has(p.id)) {
          seen.add(p.id)
          unique.push(p)
        }
      }
      setItems(unique.slice(0, MAX_PRODUCTS))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const processed = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    let list = q
      ? items.filter((p) => p.title.toLowerCase().includes(q))
      : [...items]

    const [key, dir] = sortBy.split('-')
    const mult = dir === 'desc' ? -1 : 1
    list.sort((a, b) => {
      if (key === 'price') {
        return (a.price - b.price) * mult
      }
      return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }) * mult
    })
    return list
  }, [items, debouncedSearch, sortBy])

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, sortBy, items.length])

  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageSlice = processed.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const showCount = !loading && !error && items.length > 0

  function handlePageChange(nextPage) {
    setPage(nextPage)
    // Smoothly bring user to top on page change.
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    })
  }

  return (
    <div className="space-y-0">
      <div className="mb-1.5 flex items-end justify-between gap-2 sm:mb-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-purple-950 sm:text-2xl">Inventory</h1>
          {showCount ? (
            <p className="mt-0 text-xs font-medium text-purple-600/90 sm:text-sm">
              <span className="tabular-nums text-purple-800">{processed.length}</span>
              <span className="text-purple-500"> · </span>
              showing {pageSlice.length} on this page
            </p>
          ) : null}
        </div>
      </div>

      <ListingToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading ? (
        <StatePanel variant="loading" message="Loading catalog…" className="rounded-2xl border-purple-200/60" />
      ) : null}

      {!loading && error ? (
        <StatePanel
          variant="error"
          title="Could not load data"
          message={error}
          onRetry={loadProducts}
          className="rounded-2xl"
        />
      ) : null}

      {!loading && !error && processed.length === 0 ? (
        <StatePanel
          variant="empty"
          title="No matches"
          message="Try another search or clear the box to see everything."
          className="rounded-2xl"
        />
      ) : null}

      {!loading && !error && processed.length > 0 ? (
        <>
          <ul
            className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-3.5 lg:grid-cols-5 lg:gap-4 [&>li]:min-w-0"
            aria-label="Product results"
          >
            {pageSlice.map((p) => (
              <li key={p.id} className="flex w-full">
                <ProductCard title={p.title} image={p.image} price={p.price} category={p.category} />
              </li>
            ))}
          </ul>

          {totalPages > 1 ? (
            <nav
              className="mt-6 flex flex-col items-center gap-4 border-t border-purple-200/60 pt-6 sm:mt-8 sm:flex-row sm:justify-center sm:gap-6 sm:pt-8"
              aria-label="Pagination"
            >
              <div className="order-2 flex w-full items-center justify-center gap-2 sm:order-1 sm:w-auto">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="min-w-[5.5rem] rounded-full px-4"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                >
                  Prev
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="min-w-[5.5rem] rounded-full px-4"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                >
                  Next
                </Button>
              </div>
              <p className="order-1 text-center text-sm font-medium text-purple-700 sm:order-2">
                Page <span className="tabular-nums text-purple-950">{safePage}</span>
                <span className="text-purple-400"> / </span>
                <span className="tabular-nums text-purple-950">{totalPages}</span>
              </p>
            </nav>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
