import Link from 'next/link'
import { getArtworks, getCategories, getReviews } from '@/lib/cosmic'
import ArtworkCard from '@/components/ArtworkCard'
import CategoryCard from '@/components/CategoryCard'
import ReviewCard from '@/components/ReviewCard'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const [artworks, categories, reviews] = await Promise.all([
    getArtworks(),
    getCategories(),
    getReviews(),
  ])

  const featuredArtworks = artworks.slice(0, 6)
  const featuredReviews = reviews.slice(0, 3)

  return (
    <div>
      <Hero />

      {/* Featured Artworks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-widest text-accent mb-2">Collection</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink">Featured Artworks</h2>
          </div>
          <Link
            href="/artworks"
            className="hidden md:inline-block text-sm uppercase tracking-wider text-ink border-b border-ink pb-1 hover:text-accent hover:border-accent transition-colors"
          >
            View All
          </Link>
        </div>

        {featuredArtworks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <p className="text-muted text-center py-12">No artworks available yet.</p>
        )}
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-widest text-accent mb-2">Browse</p>
              <h2 className="font-serif text-4xl md:text-5xl text-ink">Categories</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {featuredReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-widest text-accent mb-2">Testimonials</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink">What Collectors Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/reviews"
              className="inline-block text-sm uppercase tracking-wider text-ink border-b border-ink pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Read All Reviews
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}