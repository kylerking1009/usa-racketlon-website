# USA Racketlon Website

## Overview
A professional website for USA Racketlon - the national federation for Racketlon in the United States. Racketlon is a sport combining table tennis, badminton, squash, and tennis into one match.

## Current State
The website is fully functional with the following pages:
- **Home**: Hero section with sport icons, about section, upcoming events, latest news, and CTA
- **Events**: Upcoming and past tournament listings with registration links
- **Results**: Tournament match results with detailed sport-by-sport scoring
- **Gallery**: Photo gallery with lightbox viewer
- **News**: News articles and announcements
- **About**: Information about racketlon and USA Racketlon
- **Contact**: Contact information and social media links

## Tech Stack
- **Frontend**: React with TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js with in-memory storage
- **Routing**: Wouter for client-side routing
- **Data Fetching**: TanStack Query

## Project Structure
```
client/
  src/
    components/       # Reusable UI components
      EventCard.tsx   # Event display card
      Footer.tsx      # Site footer
      GalleryGrid.tsx # Photo gallery with lightbox
      Navigation.tsx  # Site navigation header
      NewsCard.tsx    # News article card
      ResultsTable.tsx # Tournament results display
      SportIcons.tsx  # Sport icon components
      ThemeProvider.tsx # Dark/light theme context
      ThemeToggle.tsx # Theme toggle button
    pages/            # Page components
      Home.tsx
      Events.tsx
      Results.tsx
      Gallery.tsx
      News.tsx
      About.tsx
      Contact.tsx
    hooks/            # Custom React hooks
    lib/              # Utility functions
server/
  routes.ts          # API endpoints
  storage.ts         # In-memory data storage with sample data
shared/
  schema.ts          # TypeScript interfaces and schemas
```

## API Endpoints
- `GET /api/events` - Fetch all events
- `GET /api/events/:id` - Fetch single event
- `GET /api/news` - Fetch all news articles
- `GET /api/news/:id` - Fetch single article
- `GET /api/results` - Fetch tournament results
- `GET /api/results/:id` - Fetch single result
- `GET /api/gallery` - Fetch gallery images

## Features
- Responsive design for mobile and desktop
- Dark/light theme toggle
- Event filtering (upcoming/past)
- Result filtering by category
- Gallery filtering by event
- Photo lightbox with navigation
- SEO optimized with meta tags

## Design System
- Primary color: Blue (USA theme)
- Accent color: Red (USA theme)
- Fonts: Inter (body), Montserrat (headings), Roboto Mono (scores/data)
- Uses Shadcn UI components

## Running Locally
The application runs with `npm run dev` which starts both the Express backend and Vite frontend on port 5000.

## Recent Changes
- Initial build of complete USA Racketlon website
- Added hero section with generated action image
- Implemented all 7 pages with full functionality
- Added sample data for events, news, results, and gallery
