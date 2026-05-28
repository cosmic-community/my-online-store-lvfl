export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    cover_image?: CosmicImage;
  };
}

export type Availability = 'Available' | 'Sold' | 'Reserved' | string;

export interface Artwork extends CosmicObject {
  type: 'artworks';
  metadata: {
    title?: string;
    description?: string;
    price?: number;
    main_image?: CosmicImage;
    gallery?: CosmicImage[];
    availability?: Availability;
    medium?: string;
    dimensions?: string;
    year_created?: number;
    category?: Category;
  };
}

export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    reviewer_name?: string;
    rating?: number;
    review_text?: string;
    artwork?: Artwork;
    review_date?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}