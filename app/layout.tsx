import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Manrope({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaya-shree-driving-school.vercel.app"),
  title: {
    default: "Jaya Shree Driving School | Driving Lessons in Visakhapatnam",
    template: "%s | Jaya Shree Driving School",
  },
  description:
    "Patient, practical driving lessons in Seethammadara, Visakhapatnam. Private and adult lessons with a trusted local instructor.",
  keywords: ["driving school Visakhapatnam", "driving lessons Seethammadara", "car driving school Vizag", "Jaya Shree Driving School"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", url: "/", siteName: "Jaya Shree Driving School",
    title: "Learn to Drive with Confidence in Visakhapatnam",
    description: "Patient one-to-one driving lessons for beginners and adults in Seethammadara.",
    images: [{ url: "/hero-driving-school.png", width: 1536, height: 1024, alt: "Jaya Shree Driving School learner car" }],
  },
  twitter: { card: "summary_large_image", title: "Jaya Shree Driving School", description: "Patient, practical driving lessons in Visakhapatnam.", images: ["/hero-driving-school.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org", "@type": "DrivingSchool",
            name: "Jaya Shree Driving School", telephone: "+91-87900-48148",
            image: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaya-shree-driving-school.vercel.app"}/hero-driving-school.png`,
            address: { "@type": "PostalAddress", streetAddress: "50-96-4/8, NRI Hospital Rd, TPT Colony, Seethammadara", addressLocality: "Visakhapatnam", addressRegion: "Andhra Pradesh", postalCode: "530013", addressCountry: "IN" },
            aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "250" },
            openingHours: "Mo-Su 07:00-21:00", priceRange: "₹₹",
          }).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
