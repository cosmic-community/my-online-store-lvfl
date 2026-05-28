# Artisan Gallery
![App Preview](https://imgix.cosmicjs.com/dbdc77e0-5a92-11f1-93fc-1339ba0f6cad-autopilot-photo-1494790108377-be9c29b29330-1779972222548.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern art gallery and e-commerce store built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎨 Beautiful artwork showcase with detailed galleries
- 📂 Category-based browsing
- ⭐ Customer reviews with star ratings
- 💰 Pricing and availability status
- 📱 Fully responsive design
- ⚡ Server-side rendering for SEO

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a183813f2c683f5f2b380c1&clone_repository=6a183931f2c683f5f2b380fb)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
> 
> User instructions: An e-commerce store / art gallery for an artist."

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, artworks, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: An e-commerce store / art gallery for an artist.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all artworks with category
const { objects } = await cosmic.objects
  .find({ type: 'artworks' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with three content types: categories, artworks, and reviews — all connected via object relationships.

## Deployment Options

Deploy to Vercel or Netlify with environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.
<!-- README_END -->