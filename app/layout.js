import { Lexend_Deca, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import KatchinCareChatWidget from "@/components/ui/WhatsAppButton";
import { AuthProvider } from "@/context/AuthContext";
const lexendDeca = Lexend_Deca({
  variable: "--font-lexend-deca",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "PMSoftwareSolutions | Web3 & Software Solutions",
  description:
    "Global leader in Web3, e-commerce, mobile apps, and custom software development services.",
  keywords: [
    "Web3",
    "e-commerce",
    "mobile apps",
    "game development",
    "blockchain",
    "custom software",
    "IT services",
    "software company",
  ],
  authors: [{ name: "PMSoftwareSolutions", url: "https://www.PMSoftwareSolutions.com" }],
  openGraph: {
    title: "PMSoftwareSolutions | Web3 & Software Experts",
    description:
      "Innovative Web3, e-commerce, and software solutions for global businesses.",
    url: "https://www.PMSoftwareSolutions.com",
    siteName: "PMSoftwareSolutions",
    images: [
      {
        url: "https://www.PMSoftwareSolutions.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PMSoftwareSolutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PMSoftwareSolutions | Web3 & Software Experts",
    description:
      "Innovative Web3, e-commerce, and software solutions for global businesses.",
    images: ["https://www.PMSoftwareSolutions.com/og-image.jpg"],
    site: "@PMSoftwareSolutions",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* <link rel="manifest" href="/site.webmanifest" /> */}
      </head>
      <body className={`${lexendDeca.variable} ${jetbrainsMono.variable} antialiased`}>
        {/* <ThemeProvider> */}
        <AuthProvider>
          <Header />
          <main>
            {children}
          </main>
          <KatchinCareChatWidget />
          <Footer />
        </AuthProvider>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}