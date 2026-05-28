// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getCategory,
  getArtworksByCategory,
  getMetafieldValue,
} from '@/lib/cosmic'
import ArtworkCard from '@/components/ArtworkCard'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const artworks = await getArtworksByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const coverImage = category.metadata?.cover_image

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[40vh] min-h-[300px] bg-ink overflow-hidden">
        {coverImage && (
          <img
            src={`${coverImage.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        )}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-white">
          <p className="text-sm uppercase tracking-widest text-cream/80 mb-2">Category</p>
          <h1 className="font-serif text-5xl md:text-6xl mb-3">{name}</h1>
          {description && <p className="max-w-2xl text-cream/90">{description}</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href="/categories"
          className="inline-flex items-center text-sm text-muted hover:text-ink mb-8 transition-colors"
        >
          ← All Categories
        </Link>

        {artworks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted py-20">No artworks in this category yet.</p>
        )}
      </div>
    </div>
  )
}