import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'MTR — Mavalli Tiffin Rooms | Since 1924',
  description: 'A hundred years of serving tradition, one plate at a time. Mavalli Tiffin Rooms — Bangalore. Experience legendary South Indian cuisine.',
  keywords: ["MTR, Mavalli Tiffin Rooms, South Indian food, Bangalore restaurant, traditional Indian cuisine, Idli, Dosa, Indian breakfast, vegetarian restaurant"],
  openGraph: {
    "title": "MTR — Mavalli Tiffin Rooms | Since 1924",
    "description": "A hundred years of serving tradition, one plate at a time. Mavalli Tiffin Rooms — Bangalore. Experience legendary South Indian cuisine.",
    "url": "https://mavallitiffinrooms.com/",
    "siteName": "MTR",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/top-view-fresh-vegetable-salad-with-different-seasonings-black_140725-104180.jpg",
        "alt": "Authentic South Indian Food Spread at MTR"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "MTR — Mavalli Tiffin Rooms | Since 1924",
    "description": "A hundred years of serving tradition, one plate at a time. Mavalli Tiffin Rooms — Bangalore. Experience legendary South Indian cuisine.",
    "images": [
      "http://img.b2bpic.net/free-photo/top-view-fresh-vegetable-salad-with-different-seasonings-black_140725-104180.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
