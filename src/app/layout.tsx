import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Paws & Care Veterinary Clinic | Premium Pet Healthcare in Dubai",
  description:
    "Dubai's trusted veterinary clinic in Jumeirah. 24/7 emergency care, vaccinations, surgery, dental care & grooming. 2,000+ pets treated since 2015. Book your appointment today.",
  keywords:
    "veterinary clinic Dubai, vet Dubai, pet hospital Jumeirah, animal clinic Dubai, 24 hour vet Dubai, pet grooming Dubai, dog vet Dubai, cat vet Dubai",
  metadataBase: new URL("https://paws-care-vet.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Paws & Care Veterinary Clinic | Premium Pet Healthcare in Dubai",
    description:
      "Dubai's trusted veterinary clinic in Jumeirah. 24/7 emergency care, vaccinations, surgery & more. Book today.",
    url: "https://paws-care-vet.vercel.app",
    siteName: "Paws & Care Veterinary Clinic",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Paws & Care Veterinary Clinic Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paws & Care Veterinary Clinic | Premium Pet Healthcare in Dubai",
    description:
      "Dubai's trusted veterinary clinic in Jumeirah. 24/7 emergency care, vaccinations, surgery & more.",
    images: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "VeterinaryCare"],
  name: "Paws & Care Veterinary Clinic",
  description:
    "Premium veterinary clinic in Jumeirah, Dubai offering 24/7 emergency care, vaccinations, surgery, dental care and grooming services.",
  url: "https://paws-care-vet.vercel.app",
  telephone: "+971585324519",
  email: "info@pawsandcare.ae",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Villa 42, Jumeirah Beach Road",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    postalCode: "00000",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2048,
    longitude: 55.2708,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "312",
  },
  priceRange: "$$",
  image:
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1200&q=80",
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="gtag-base"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PLACEHOLDER');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-cream text-forest antialiased">
        {children}
      </body>
    </html>
  );
}
