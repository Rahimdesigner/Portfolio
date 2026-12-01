import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const title = "A Rahim | Digital Marketing Specialist";
const description =
  "Portfolio of A Rahim, a Digital Marketing Specialist based in Madurai, India: SEO, organic visibility, creative communication and product marketing for technology-focused businesses.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "A Rahim" }],
  keywords: [
    "A Rahim",
    "Digital Marketing Specialist",
    "SEO",
    "Organic Growth",
    "Product Marketing",
    "LinkedIn Personal Branding",
    "Blockchain Marketing",
    "Madurai",
  ],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1f3c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
