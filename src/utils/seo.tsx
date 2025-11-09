import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  twitterCard?: string;
  structuredData?: object;
  keywords?: string;
  author?: string;
}

export function SEO({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = '/og-default.jpg',
  twitterCard = 'summary_large_image',
  structuredData,
  keywords = 'football statistics, soccer stats, player comparison, team analysis, xG, expected goals, football data, radar charts, Premier League, La Liga, Bundesliga, Serie A, Ligue 1',
  author = 'FootballStats Team'
}: SEOProps) {
  const fullTitle = title === 'Home' ? 'FootballStats - Interactive Football Analysis & Statistics' : `${title} | FootballStats`;
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com';
  const canonicalUrl = canonical || (typeof window !== 'undefined' ? window.location.href : siteUrl);
  const imageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${title} - FootballStats`} />
      <meta property="og:site_name" content="FootballStats" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={`${title} - FootballStats`} />
      <meta name="twitter:site" content="@FootballStats" />
      <meta name="twitter:creator" content="@FootballStats" />

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#2563EB" />
      <meta name="msapplication-TileColor" content="#2563EB" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="FootballStats" />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}

export function generatePlayerStructuredData(player: {
  name: string;
  position: string;
  club: string;
  nation: string;
  age: number;
  stats?: Record<string, number>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: player.name,
    jobTitle: player.position,
    nationality: player.nation,
    age: player.age,
    affiliation: {
      '@type': 'SportsTeam',
      name: player.club,
      sport: 'Football'
    },
    sport: 'Football',
    ...(player.stats && {
      additionalProperty: Object.entries(player.stats).map(([key, value]) => ({
        '@type': 'PropertyValue',
        name: key,
        value: value
      }))
    })
  };
}

export function generateTeamStructuredData(team: {
  name: string;
  league: string;
  founded?: number;
  location?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsTeam',
    name: team.name,
    sport: 'Football',
    memberOf: {
      '@type': 'SportsOrganization',
      name: team.league
    },
    ...(team.founded && { foundingDate: team.founded }),
    ...(team.location && { location: team.location })
  };
}

export function generateWebsiteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FootballStats',
    alternateName: 'Football Statistics & Analysis Platform',
    description: 'Interactive football statistics and analysis platform for comparing players and teams across Europe\'s top leagues',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com'}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    },
    publisher: {
      '@type': 'Organization',
      name: 'FootballStats',
      logo: {
        '@type': 'ImageObject',
        url: `${typeof window !== 'undefined' ? window.location.origin : 'https://footballstats.com'}/logo.png`
      }
    }
  };
}
