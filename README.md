# FootballStats - Interactive Football Analysis Platform

A modern, SEO-friendly football statistics and analysis platform built with React, TypeScript, and Vite. Compare players and teams across Europe's top leagues with interactive radar charts, scatter plots, and detailed performance metrics.

## Features

### Core Functionality
- **Player Comparison**: Side-by-side radar charts with position-specific metrics
- **Team Analysis**: Compare teams across attacking, defending, and possession metrics
- **XY Plots**: Interactive scatter plots showing relationships between performance metrics
- **Player & Team Profiles**: Detailed statistics with percentile rankings
- **Multi-language Support**: EN, FR, ES, TR (i18n ready)
- **Dark/Light Theme**: Persistent theme preference with smooth transitions

### SEO Optimizations

#### 1. Meta Tags & OpenGraph
- Comprehensive meta descriptions on every page
- OpenGraph tags for social media sharing
- Twitter Card support
- Dynamic page titles with consistent branding
- Theme color meta tag for mobile browsers

#### 2. Structured Data (JSON-LD)
- Person schema for player profiles
- SportsTeam schema for team profiles
- WebSite schema on homepage
- Rich snippets for better search engine understanding

#### 3. Technical SEO
- **Semantic HTML**: Proper heading hierarchy (h1, h2, h3)
- **robots.txt**: Configured for optimal crawling
- **sitemap.xml**: All important pages listed
- **Canonical URLs**: Prevent duplicate content issues
- **Image Alt Tags**: Accessibility and SEO
- **Mobile-First Design**: Responsive across all devices
- **Fast Load Times**: Optimized bundle size and code splitting

#### 4. Content SEO
- Descriptive page titles and meta descriptions
- Keyword optimization for football statistics niche
- Internal linking between related pages (player profiles → compare)
- Clear content hierarchy with descriptive headings
- Guide page for educational content

#### 5. Performance
- Preconnect to Google Fonts
- CSS and JS minification
- Tree-shaking for smaller bundles
- Lazy loading considerations

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Container.tsx   # Layout wrapper
│   ├── TopNav.tsx      # Navigation with theme/language switcher
│   └── RadarCard.tsx   # Interactive radar chart component
├── pages/              # Route components
│   ├── Home.tsx        # Landing page
│   ├── Players.tsx     # Player list with filters
│   ├── Teams.tsx       # Team list with filters
│   ├── PlayerProfile.tsx  # Individual player page
│   ├── TeamProfile.tsx    # Individual team page
│   ├── ComparePlayers.tsx # Player comparison tool
│   ├── CompareTeams.tsx   # Team comparison tool
│   ├── PlotTeams.tsx      # XY scatter plots
│   └── Guide.tsx          # User guide
├── data/               # Mock JSON data
│   ├── players.json    # Player statistics
│   ├── teams.json      # Team statistics
│   └── metrics.json    # Metric definitions
├── i18n/               # Internationalization
│   ├── config.ts       # i18next setup
│   └── en.json         # English translations
├── store/              # State management
│   └── useStore.ts     # Zustand store for filters/theme
├── utils/              # Utilities
│   ├── seo.tsx         # SEO component & helpers
│   └── export.ts       # Chart export functionality
└── App.tsx             # Main app with routing
```

## SEO Best Practices Implemented

### 1. URL Structure
Clean, descriptive URLs:
- `/players` - Player index
- `/players/vinicius-junior` - Player profile
- `/teams/manchester-city` - Team profile
- `/compare/players` - Comparison tool
- `/plots/teams` - Data visualization

### 2. Title Tag Format
`{Page Title} | FootballStats`

Examples:
- "Vinícius Júnior | FootballStats"
- "Compare Players | FootballStats"
- "Home | FootballStats"

### 3. Meta Description Guidelines
- 150-160 characters
- Includes primary keywords
- Compelling call-to-action
- Unique for each page

### 4. Image Optimization
- Descriptive alt text
- Proper aspect ratios
- Lazy loading where appropriate
- WebP format support

### 5. Internal Linking
- Related player suggestions on profiles
- Compare CTAs throughout
- Breadcrumb navigation where applicable
- Footer with sitemap

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Update SEO Settings

Edit `src/utils/seo.tsx` to customize:
- Default OG images
- Site name
- Twitter handle (if applicable)

### Update Sitemap

Edit `public/sitemap.xml` to add new pages or update priorities.

### Update robots.txt

Edit `public/robots.txt` to modify crawling rules.

## Environment Variables

No environment variables required for the frontend-only version.

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Performance Metrics

Current bundle sizes:
- Main JS: ~667 KB (199 KB gzipped)
- CSS: ~18 KB (4 KB gzipped)
- HTML: ~1.2 KB

## Future Enhancements

- Server-side rendering (SSR) for improved SEO
- Dynamic sitemap generation
- Prerendering for static pages
- Image optimization pipeline
- Progressive Web App (PWA) features
- Advanced analytics integration

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **i18next** - Internationalization
- **React Helmet Async** - SEO meta tags
- **html-to-image** - Chart export

## License

Educational project for demonstration purposes.

## Contributing

This is a learning project. Feel free to fork and adapt for your needs.

## SEO Checklist

- [x] Unique title tags for all pages
- [x] Meta descriptions (150-160 chars)
- [x] OpenGraph tags
- [x] Structured data (JSON-LD)
- [x] Canonical URLs
- [x] Mobile responsive design
- [x] Fast page load (<3s)
- [x] robots.txt configured
- [x] sitemap.xml created
- [x] Semantic HTML
- [x] Alt text for images
- [x] Internal linking
- [x] Clear content hierarchy
- [x] HTTPS ready
- [x] Accessibility (WCAG AA)

## Contact

For questions or feedback about this project, please open an issue.
