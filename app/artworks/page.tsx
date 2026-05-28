import { getArtworks } from '@/lib/cosmic'
import ArtworkCard from '@/components/ArtworkCard'

export const metadata = {
  title: 'All Artworks — Artisan Gallery',
}

export default async function ArtworksPage() {
  const artworks = await getArtworks()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-widest text-accent mb-2">Gallery</p>
        <h1 className="font-serif text-5xl md:text-6xl text-ink mb-4">All Artworks</h1>
        <p className="text-muted max-w-2xl mx-auto">
          Explore the complete collection of original artworks.
        </p>
      </div>

      {artworks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted py-20">No artworks available.</p>
      )}
    </div>
  )
}