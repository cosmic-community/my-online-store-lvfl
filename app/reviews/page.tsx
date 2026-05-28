import { getReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export const metadata = {
  title: 'Reviews — Artisan Gallery',
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-widest text-accent mb-2">Testimonials</p>
        <h1 className="font-serif text-5xl md:text-6xl text-ink mb-4">Collector Reviews</h1>
        <p className="text-muted max-w-2xl mx-auto">
          What collectors are saying about the work.
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted py-20">No reviews yet.</p>
      )}
    </div>
  )
}