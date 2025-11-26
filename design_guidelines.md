# USA Racketlon Website - Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from successful sports federation sites (Racketlon Canada, USA Ultimate, national sport federations) with emphasis on community engagement, event promotion, and visual storytelling through tournament photography.

**Core Principles**:
- Community-first design celebrating players and events
- Clear event information architecture
- Photo-forward approach showcasing the sport's energy
- Professional yet accessible aesthetic

---

## Typography System

**Font Families** (Google Fonts):
- **Primary**: Inter (400, 500, 600, 700) - Clean, modern, excellent readability
- **Display**: Montserrat (600, 700, 800) - Bold headlines and sport names
- **Accent**: Roboto Mono (400, 500) - Scores, dates, technical data

**Hierarchy**:
- Hero Headlines: Montserrat 700, 3xl-6xl
- Section Headers: Montserrat 600, 2xl-4xl
- Body Text: Inter 400, base-lg
- Sport Labels: Montserrat 600, sm-base uppercase
- Event Details: Roboto Mono 400, sm
- Results/Scores: Roboto Mono 500, lg-xl

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm (e.g., p-4, gap-8, mt-12, py-20)

**Containers**:
- Full-width sections: max-w-7xl mx-auto px-6
- Content blocks: max-w-4xl
- Event cards grid: max-w-6xl

**Grid Patterns**:
- Events: 3-column on desktop (lg:grid-cols-3), 2-col tablet (md:grid-cols-2), single mobile
- News articles: 3-column masonry-style
- Photo gallery: 4-column responsive grid (lg:grid-cols-4)
- Results tables: Full-width responsive with horizontal scroll on mobile

---

## Component Library

### Navigation
- Sticky header with transparent background over hero, solid on scroll
- Logo left, navigation right
- Links: Home, Events, Results, Gallery, News, About, Contact
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- **Large hero image**: Action shot from tournament (players mid-rally, tournament atmosphere)
- Height: 70vh on desktop, 60vh mobile
- Overlay: Dark gradient (top: transparent, bottom: rgba(0,0,0,0.5))
- Centered headline with blurred-background button
- Sport icons row (table tennis, badminton, squash, tennis) overlapping bottom of hero

### Event Cards
- Card design with image thumbnail top
- Date badge (absolute positioned, top-right corner)
- Event title, location, status badge (Upcoming/Past/Registration Open)
- CTA button for registration or results
- Hover: Subtle lift (translate-y-1) and shadow enhancement

### Results Display
- Tournament header with date/location
- Category tabs (Men's Elite, Women's Elite, Mixed, Juniors)
- Match results in expandable accordions
- Individual sport scores displayed in Roboto Mono
- Winner highlighted with subtle background

### Photo Gallery
- Masonry grid layout for dynamic photo sizes
- Lightbox modal on click
- Photo captions with event name and date
- Filter by event/year

### News/Blog Cards
- Featured image (16:9 aspect ratio)
- Publication date
- Headline (2-3 lines max)
- Excerpt (3-4 lines)
- "Read more" link

### Footer
- 4-column layout: About, Quick Links, Upcoming Events, Newsletter Signup
- Social media icons (Facebook, Instagram, Email)
- Copyright and federation details
- Links to FIR (International Racketlon) and member resources

---

## Page Structures

### Homepage
1. **Hero** with tournament action image and sport icons
2. **About Racketlon** - Brief explanation with 4-sport visual breakdown
3. **Upcoming Events** - 3-6 event cards with registration CTAs
4. **Latest News** - 3-column grid of recent articles
5. **Recent Results** - Quick highlights from last tournament
6. **Photo Spotlight** - Featured tournament gallery preview
7. **Join Community** - CTA section with newsletter signup and social links

### Events Page
- Filter/sort controls (upcoming/past, location, category)
- Calendar view option and list view toggle
- Detailed event cards with full tournament info
- Past events with results links

### Results Page
- Tournament selector dropdown
- Category filtering
- Detailed match results with expandable sport-by-sport scores
- Player profiles linked where applicable

### Gallery Page
- Multi-row masonry grid
- Event-based organization
- Year filters
- High-resolution tournament photos

---

## Images

**Required Images**:

1. **Hero Image**: Dynamic action shot - player mid-serve or rally moment, tournament crowd visible, professional sports photography quality, 1920x1080px minimum

2. **Sport Icon Images**: Clean icons/illustrations for table tennis paddle, badminton racket, squash racket, tennis racket - use as visual separators throughout site

3. **Event Thumbnails**: Tournament venue photos, player groups, competition moments - 800x600px for each event card

4. **Gallery Photos**: 20-30 high-quality tournament photos showing:
   - Competition action shots
   - Victory celebrations
   - Player portraits
   - Venue atmospheres
   - Community moments

5. **News Article Images**: Featured images for each blog post/news item (1200x675px, 16:9)

6. **About Page**: Infographic-style visual explaining racketlon scoring and sport order

**Image Treatment**: All images use subtle shadow (shadow-lg), rounded corners (rounded-lg), and maintain consistent aspect ratios across similar components.

---

## Interactions & Animations

**Minimal, purposeful animation**:
- Smooth scroll to sections (scroll-behavior: smooth)
- Card hover effects (scale-102, shadow enhancement)
- Button hover states (built-in)
- Image gallery fade-in on load
- Sport icons subtle pulse on homepage hero

**No complex scroll-triggered animations** - maintain performance and accessibility.

---

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation for all components
- Focus indicators visible and distinct
- Sufficient contrast ratios (WCAG AA minimum)
- Alt text for all tournament and gallery images
- Form labels properly associated
- Semantic HTML throughout