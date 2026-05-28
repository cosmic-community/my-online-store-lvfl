export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-serif text-2xl mb-3">Artisan Gallery</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Original artworks by an independent artist. Each piece tells a story.
            </p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><a href="/artworks" className="hover:text-cream transition-colors">All Artworks</a></li>
              <li><a href="/categories" className="hover:text-cream transition-colors">Categories</a></li>
              <li><a href="/reviews" className="hover:text-cream transition-colors">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-4">Contact</h4>
            <p className="text-cream/70 text-sm">
              For inquiries about specific pieces or commissions, please reach out.
            </p>
          </div>
        </div>
        <div className="border-t border-cream/20 mt-12 pt-8 text-center text-xs text-cream/60">
          © {new Date().getFullYear()} Artisan Gallery. All rights reserved.
        </div>
      </div>
    </footer>
  )
}