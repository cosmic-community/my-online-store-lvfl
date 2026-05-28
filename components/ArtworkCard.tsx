import Link from 'next/link'
import { Artwork } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import AvailabilityBadge from '@/components/AvailabilityBadge'

export default function ArtworkCard({ artwork }: { artwork: Artwork }) {
  const title = getMetafieldValue(artwork.metadata?.title) || artwork.title
  const medium = getMetafieldValue(artwork.metadata?.medium)
  const price = artwork.metadata?.price
  const availability = getMetafieldValue(artwork.metadata?.availability)
  const image = artwork.metadata?.main_image

  return (
    <Link href={`/artworks/${artwork.slug}`} className="group block">
      <div className="relative aspect-[4/5] bg-white overflow-hidden mb-4">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">No image</div>
        )}
        {availability && (
          <div className="absolute top-4 left-4">
            <AvailabilityBadge availability={availability} />
          </div>
        )}
      </div>
      <div>
        <h3 className="font-serif text-xl text-ink group-hover:text-accent transition-colors mb-1">
          {title}
        </h3>
        {medium && <p className="text-sm text-muted mb-2">{medium}</p>}
        {price !== undefined && price !== null && (
          <p className="text-ink font-medium">${Number(price).toLocaleString()}</p>
        )}
      </div>
    </Link>
  )
}