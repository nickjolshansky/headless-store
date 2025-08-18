# Headless Store

This monorepo contains a headless e-commerce store built with a Nuxt frontend with Tailwind and Stripe and a Strapi CMS backend with SQLite. It features 10 cat toy products created in Strapi and presented through a simple frontend that allows users to add them to a cart and checkout with Stripe in sandbox mode.

## Project Structure

```
apps/
  cms/        # Strapi CMS backend
  web/        # Nuxt.js frontend
```

### apps/cms
- Strapi-based CMS for managing products, categories, and content.
- Configuration files and plugins are in `config/`.
- Database and uploads are stored in `data/` and `public/uploads/`.

### apps/web
- Nuxt.js 3 frontend for the e-commerce store.
- Components, composables, and stores for product display and cart management.
- Tailwind CSS for styling.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [pnpm](https://pnpm.io/) (for local development)

### Local Development

#### Start Strapi CMS
```
cd apps/cms
pnpm install
pnpm develop
```

#### Start Nuxt.js Frontend
```
cd apps/web
pnpm install
pnpm dev
```

#### 4. Access the apps
- Strapi Admin: [http://localhost:1337/admin](http://localhost:1337/admin)
- Nuxt Storefront: [http://localhost:3000](http://localhost:3000)

## Environment Variables
- Copy `.env.example` to `.env` in each app and update as needed.

