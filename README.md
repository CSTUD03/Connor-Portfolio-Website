# Connor J. Studulski - Personal Portfolio

A modern, responsive portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Glass-morphism design over stunning Isle of Skye background
- Smooth scroll animations with Framer Motion
- Fully responsive design (mobile, tablet, desktop)
- SEO optimized with Open Graph and Twitter cards
- TypeScript for type safety
- Tailwind CSS for styling

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Cormorant Garamond, Jost (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. Clone or download this repository:

```bash
cd connor-portfolio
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

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy this portfolio:

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

Your site will be live in about a minute!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

### Deploy to Other Platforms

For other platforms, build the project first:

```bash
npm run build
```

Then follow your platform's deployment instructions for Next.js applications.

## Project Structure

```
connor-portfolio/
├── public/
│   └── background.jpg       # Isle of Skye background image
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and Tailwind
│   │   ├── layout.tsx       # Root layout with metadata
│   │   └── page.tsx         # Main page component
│   └── components/
│       ├── Navigation.tsx   # Fixed navigation bar
│       ├── Background.tsx   # Blurred background image
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Experience.tsx   # Work experience timeline
│       ├── Skills.tsx       # Skills grid
│       ├── Beyond.tsx       # Personal interests
│       ├── Contact.tsx      # Contact information
│       └── Footer.tsx       # Site footer
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

### Changing Colors

Edit the color variables in `tailwind.config.ts` and `src/app/globals.css`.

### Updating Content

All content is stored directly in the component files under `src/components/`. Edit the relevant component to update your information.

### Changing the Background

Replace `public/background.jpg` with your own image. The blur and overlay effects will be applied automatically.

## License

This project is open source and available for personal use.

---

Built with care by Connor J. Studulski
