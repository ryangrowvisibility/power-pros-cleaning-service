import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Power Pros Cleaning Service | BBB A+ Certified Fresno Cleaners",
  description:
    "Fresno's BBB A+ certified professional cleaning service. Residential and commercial cleaning by trained staff. Founded by Jim Avila. Serving Fresno County.",
  openGraph: {
    title: "Power Pros Cleaning Service | Fresno, CA",
    description:
      "BBB A+ certified professional cleaning. House cleaning, deep cleaning, move-in/out, commercial. Trained employees. Fresno County.",
    images: [
      "https://s3-media0.fl.yelpcdn.com/bphoto/aRMccR3JvQFaaLUwQGC7rg/l.jpg",
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700;800&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HouseCleaning",
              name: "Power Pros Cleaning Service",
              description:
                "BBB A+ certified professional cleaning service serving Fresno County with trained employees.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1330 E Terrace Ave",
                addressLocality: "Fresno",
                addressRegion: "CA",
                postalCode: "93704",
                addressCountry: "US",
              },
              telephone: "(559) 803-3209",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4",
                reviewCount: "4",
              },
              areaServed: "Fresno County, CA",
              openingHours: "Mo-Fr 08:00-17:00",
              priceRange: "$$",
              founder: {
                "@type": "Person",
                name: "Jim Avila",
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
