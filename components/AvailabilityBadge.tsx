export default function AvailabilityBadge({ availability }: { availability: string }) {
  const normalized = availability.toLowerCase()
  let bgClass = 'bg-green-100 text-green-800'

  if (normalized === 'sold') {
    bgClass = 'bg-red-100 text-red-800'
  } else if (normalized === 'reserved') {
    bgClass = 'bg-yellow-100 text-yellow-800'
  } else if (normalized === 'available') {
    bgClass = 'bg-green-100 text-green-800'
  }

  return (
    <span className={`inline-block px-3 py-1 text-xs uppercase tracking-wider font-medium ${bgClass}`}>
      {availability}
    </span>
  )
}