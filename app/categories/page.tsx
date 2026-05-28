import { getCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export const metadata = {
  title: 'Categories — Artisan Gallery',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-widest text-accent mb-2">Browse</p>
        <h1 className="font-serif text-5xl md:text-6xl text-ink mb-4">Categories</h1>
        <p className="text-muted max-w-2xl mx-auto">
          Explore artworks by collection.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted py-20">No categories available.</p>
      )}
    </div>
  )
}