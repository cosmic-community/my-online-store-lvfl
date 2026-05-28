import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryCard({ category }: { category: Category }) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.cover_image

  return (
    <Link href={`/categories/${category.slug}`} className="group block relative overflow-hidden bg-ink aspect-[3/4]">
      {image && (
        <img
          src={`${image.imgix_url}?w=800&h=1067&fit=crop&auto=format,compress`}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
        />
      )}
      <div className="relative h-full flex flex-col justify-end p-8 text-white">
        <h3 className="font-serif text-3xl mb-2">{name}</h3>
        {description && <p className="text-sm text-white/80 line-clamp-2">{description}</p>}
        <p className="text-xs uppercase tracking-widest mt-4 border-b border-white/60 pb-1 inline-block self-start">
          Explore →
        </p>
      </div>
    </Link>
  )
}