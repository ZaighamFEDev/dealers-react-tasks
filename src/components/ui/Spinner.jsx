export default function Spinner({ label = 'Loading' }) {
  return (
    <span
      className="inline-block size-9 animate-spin rounded-full border-2 border-purple-200 border-t-purple-600"
      role="status"
      aria-label={label}
    />
  )
}
