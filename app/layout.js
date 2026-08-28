
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Red Chillies Restaurant",
  description: "Enjoy expertly crafted food in a cozy and luxurious setting.",
  keywords: ["fine dining", "restaurant", "Nepal", "Nepali cuisine", "luxury dining"],
  openGraph: {
    title: "Red Chillies Restaurant",
    description: "Enjoy expertly crafted food in a cozy and luxurious setting.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        width: 1920,
        height: 1080,
        alt: "Red Chillies Restaurant ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Red Chillies Restaurant",
    description: "Enjoy expertly crafted food in a cozy and luxurious setting.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-[#0A0A0A] text-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}