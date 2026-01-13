# Tagore - AI Development Agency Website

A sophisticated Next.js website for Tagore AI development agency, featuring GSAP animations, text splitting effects, and a minimalist design inspired by premium wellness brands.

## Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Smooth Animations**: GSAP with ScrollTrigger and SplitType text animations
- **Responsive Design**: Mobile-first approach with elegant transitions
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Beautiful UI**: Warm beige/cream color palette with sophisticated typography

## Pages

- **Home**: Hero section with animated text, capabilities overview, and impact stats
- **About**: Company philosophy and approach
- **Capabilities**: Three main capability categories (Automations, Custom Models, Infrastructure)
- **Portfolio**: Case studies with filtering by category
- **Contact**: Contact form with validation

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Navigate to the project directory:
```bash
cd tagore
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel

#### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

The deployment will be available at `tagore.vercel.app` or your custom domain.

#### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure settings
6. Click "Deploy"

### GitHub Setup

1. Initialize git repository:
```bash
git init
git add .
git commit -m "Initial commit: Tagore AI agency website"
```

2. Create a new repository on GitHub named `tagore` or `tagore-dev`

3. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/tagore.git
git branch -M main
git push -u origin main
```

## Project Structure

```
tagore/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AnimatedText.tsx
│   ├── FadeInSection.tsx
│   ├── Footer.tsx
│   └── Header.tsx
├── public/
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  cream: { ... },
  sage: { ... }
}
```

### Fonts

The project uses:
- **Cormorant Garamond** for headings (serif)
- **Inter** for body text (sans-serif)

Change fonts in `app/globals.css`.

### Animation Timing

Adjust GSAP animation settings in:
- `components/AnimatedText.tsx`
- `components/FadeInSection.tsx`

## Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://tagore.vercel.app
```

## Performance

- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Minimal JavaScript bundle size
- Fast page transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved

## Contact

For questions or support, contact: hello@tagore.ai

---

Built with ❤️ using Next.js, TypeScript, and GSAP
