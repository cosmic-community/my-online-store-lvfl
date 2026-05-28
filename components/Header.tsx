import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-cream border-b border-gray-200 sticky top-0 z-40 backdrop-blur-sm bg-cream/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-serif text-2xl text-ink hover:text-accent transition-colors">
            Artisan Gallery
          </Link>
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/artworks"
              className="text-sm uppercase tracking-widest text-ink hover:text-accent transition-colors"
            >
              Artworks
            </Link>
            <Link
              href="/categories"
              className="text-sm uppercase tracking-widest text-ink hover:text-accent transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/reviews"
              className="text-sm uppercase tracking-widest text-ink hover:text-accent transition-colors"
            >
              Reviews
            </Link>
          </nav>
          <nav className="flex md:hidden items-center gap-4">
            <Link href="/artworks" className="text-xs uppercase tracking-wider text-ink">
              Shop
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}