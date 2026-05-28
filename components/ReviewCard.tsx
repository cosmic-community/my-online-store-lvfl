import Link from 'next/link'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ReviewCard({
  review,
  hideArtwork = false,
}: {
  review: Review
  hideArtwork?: boolean
}) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const reviewText = getMetafieldValue(review.metadata?.review_text)
  const rating = review.metadata?.rating || 0
  const artwork = review.metadata?.artwork
  const reviewDate = getMetafieldValue(review.metadata?.review_date)

  const numericRating = typeof rating === 'number' ? rating : parseInt(String(rating), 10) || 0

  return (
    <div className="bg-white p-8 border border-gray-200 hover:border-accent transition-colors h-full flex flex-col">
      <div className="flex items-center mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < numericRating ? 'text-accent' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>

      {reviewText && (
        <p className="text-ink leading-relaxed mb-6 flex-grow italic">"{reviewText}"</p>
      )}

      <div className="border-t border-gray-100 pt-4">
        <p className="font-serif text-lg text-ink">{reviewerName}</p>
        {reviewDate && <p className="text-xs text-muted mt-1">{reviewDate}</p>}
        {!hideArtwork && artwork && (
          <Link
            href={`/artworks/${artwork.slug}`}
            className="text-xs uppercase tracking-wider text-accent hover:underline mt-2 inline-block"
          >
            On: {artwork.title}
          </Link>
        )}
      </div>
    </div>
  )
}