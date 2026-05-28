'use client'

import { useState } from 'react'
import { CosmicImage } from '@/types'

export default function ArtworkGallery({
  images,
  title,
}: {
  images: CosmicImage[]
  title: string
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-white flex items-center justify-center text-muted">
        No image available
      </div>
    )
  }

  const activeImage = images[activeIndex]

  if (!activeImage) {
    return null
  }

  return (
    <div>
      <div className="aspect-[4/5] bg-white overflow-hidden mb-4 shadow-lg">
        <img
          src={`${activeImage.imgix_url}?w=1600&h=2000&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`aspect-square overflow-hidden border-2 transition-colors ${
                idx === activeIndex ? 'border-ink' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${title} ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}