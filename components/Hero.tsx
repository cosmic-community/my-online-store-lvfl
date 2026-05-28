import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-accent mb-4">Original Artworks</p>
            <h1 className="font-serif text-5xl md:text-7xl text-ink leading-tight mb-6">
              Where every piece tells a story
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-8 max-w-lg">
              Discover original artworks crafted with passion and precision. Each piece is one of a kind, made to be treasured.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/artworks"
                className="inline-block bg-ink text-cream px-8 py-4 uppercase tracking-widest text-sm hover:bg-accent transition-colors"
              >
                Browse Collection
              </Link>
              <Link
                href="/categories"
                className="inline-block border border-ink text-ink px-8 py-4 uppercase tracking-widest text-sm hover:bg-ink hover:text-cream transition-colors"
              >
                View Categories
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] bg-white shadow-2xl">
            <img
              src="https://imgix.cosmicjs.com/d46d8b70-5a92-11f1-93fc-1339ba0f6cad-autopilot-photo-1541680670548-88e8cd23c0f4-1779972210068.jpeg?w=1200&h=1500&fit=crop&auto=format,compress"
              alt="Featured artwork"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}