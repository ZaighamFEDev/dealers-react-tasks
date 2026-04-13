import TextField from '../ui/TextField.jsx'
import SelectField from '../ui/SelectField.jsx'

function SearchIcon({ className }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'price-asc', label: 'Price ↑' },
  { value: 'price-desc', label: 'Price ↓' },
]

const controlChrome =
  'h-12 rounded-2xl border-0 bg-white shadow-md shadow-purple-900/[0.06] ring-1 ring-purple-200/60 focus:border-transparent focus:ring-2 focus:ring-purple-400/40'

export default function ListingToolbar({ searchQuery, onSearchChange, sortBy, onSortChange }) {
  return (
    <section
      className="sticky top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-20 mb-3 bg-white/90 py-2 backdrop-blur-lg sm:top-[calc(4rem+env(safe-area-inset-top,0px))] sm:mb-4 sm:py-3"
      aria-label="Search and sort"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3">
        <TextField
          label="Search products"
          labelClassName="sr-only"
          type="search"
          placeholder="Search by product name…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          autoComplete="off"
          startIcon={<SearchIcon className="opacity-85" />}
          inputClassName={controlChrome}
          className="min-w-0 flex-1"
        />
        <SelectField
          label="Sort order"
          labelClassName="sr-only"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full shrink-0 sm:w-[11.5rem]"
          selectClassName={`${controlChrome} pl-4 font-medium text-purple-900`}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </SelectField>
      </div>
    </section>
  )
}
