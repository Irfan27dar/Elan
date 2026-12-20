import "./globals.css";
import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Inter } from "next/font/google";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--f-serif" });
const caps = Montserrat({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-caps" });
const body = Inter({ subsets: ["latin"], weight: ["300", "400"], variable: "--f-body" });
export const metadata: Metadata = {
  title: "Élan by Nickelloh | Luxury Hair & Beauty Salon in Dubai",
  description: "Luxury hair and beauty salon in Dubai. Textured hair specialists, makeup, nails, lashes and brows, and the Élan rental Look Book, all under one roof.",
  icons: { icon: { url: "/brand/favicon-gold.png", type: "image/png", sizes: "96x96" }, apple: "/brand/apple-icon-gold.png" },
  openGraph: { images: ["/media/img/space-wide-01.webp"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${serif.variable} ${caps.variable} ${body.variable}`}><body>{children}</body></html>;
}
