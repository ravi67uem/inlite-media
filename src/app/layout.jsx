import './globals.css'

export const metadata = {
  title: 'Inlite Media | Creative Marketing Agency in Gaya, Bihar',
  description: 'Meet Inlite Media, a creative marketing team in Gaya working across branding, social media, content, advertising and search.',
  keywords: ['creative marketing agency', 'Gaya', 'Bihar', 'social media', 'branding', 'Inlite Media'],
  authors: [{ name: 'Inlite Media' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Inlite Media | Creative Marketing Agency in Gaya, Bihar',
    description: 'A creative marketing team in Gaya, Bihar helping brands grow through content and campaigns.',
    type: 'website',
    url: 'https://inlitemedia.in',
  },
  icons: {
    icon: '/assets/logo.svg',
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Inlite Media",
  "url": "https://inlitemedia.in",
  "sameAs": [
    "https://www.instagram.com/inlitemedia/",
    "https://www.facebook.com/people/Inlite-Media/61583128961822/",
    "https://www.linkedin.com/company/inlitemedia/"
  ],
  "description": "Inlite Media is a creative marketing team in Gaya, Bihar, working across branding, social media, content, advertising, and search."
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
