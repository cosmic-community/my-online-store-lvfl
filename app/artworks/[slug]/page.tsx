// app/artworks/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArtwork, getReviewsForArtwork, getMetafieldValue } from '@/lib/cosmic'
import AvailabilityBadge from '@/components/AvailabilityBadge'
import ReviewCard from '@/components/ReviewCard'
import ArtworkGallery from '@/components/ArtworkGallery'

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const artwork = await getArtwork(slug)

  if (!artwork) {
    notFound()
  }

  const reviews = await getReviewsForArtwork(artwork.id)
  const title = getMetafieldValue(artwork.metadata?.title) || artwork.title
  const description = getMetafieldValue(artwork.metadata?.description)
  const medium = getMetafieldValue(artwork.metadata?.medium)
  const dimensions = getMetafieldValue(artwork.metadata?.dimensions)
  const year = artwork.metadata?.year_created
  const price = artwork.metadata?.price
  const availability = getMetafieldValue(artwork.metadata?.availability)
  const category = artwork.metadata?.category

  const mainImage = artwork.metadata?.main_image
  const gallery = artwork.metadata?.gallery || []
  const allImages = mainImage ? [mainImage, ...gallery] : gallery

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Link
        href="/artworks"
        className="inline-flex items-center text-sm text-muted hover:text-ink mb-8 transition-colors"
      >
        ← Back to Artworks
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Gallery */}
        <div>
          <ArtworkGallery images={allImages} title={title} />
        </div>

        {/* Details */}
        <div className="lg:pt-8">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-sm uppercase tracking-widest text-accent hover:underline mb-3 inline-block"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}

          <h1 className="font-serif text-4xl md:text-5xl text-ink mb-4">{title}</h1>

          <div className="flex items-center gap-4 mb-8">
            {availability && <AvailabilityBadge availability={availability} />}
            {year && <span className="text-muted text-sm">{year}</span>}
          </div>

          {price !== undefined && price !== null && (
            <div className="mb-8">
              <p className="text-3xl font-serif text-ink">${Number(price).toLocaleString()}</p>
            </div>
          )}

          {description && (
            <div className="prose prose-sm max-w-none text-muted mb-8 leading-relaxed">
              <p>{description}</p>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6 space-y-3">
            {medium && (
              <div className="flex">
                <span className="text-sm uppercase tracking-wider text-muted w-32">Medium</span>
                <span className="text-sm text-ink">{medium}</span>
              </div>
            )}
            {dimensions && (
              <div className="flex">
                <span className="text-sm uppercase tracking-wider text-muted w-32">Dimensions</span>
                <span className="text-sm text-ink">{dimensions}</span>
              </div>
            )}
            {year && (
              <div className="flex">
                <span className="text-sm uppercase tracking-wider text-muted w-32">Year</span>
                <span className="text-sm text-ink">{year}</span>
              </div>
            )}
          </div>

          {availability === 'Available' && (
            <button className="mt-10 w-full bg-ink text-cream py-4 px-8 uppercase tracking-widest text-sm hover:bg-accent transition-colors">
              Inquire About This Piece
            </button>
          )}
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mt-24">
          <h2 className="font-serif text-3xl text-ink mb-8">Collector Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} hideArtwork />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}