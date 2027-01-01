import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  Noto_Sans_Sinhala,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/common/headers";
import Footer from "@/components/common/footer";
import NewYearPopup from "@/components/common/newYearPopup";
import PageScrollWrapper from "@/components/common/wrappers/pageScrollWrapper";

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Loaded only on pages that contain Sinhala text.
const sinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  subsets: ["sinhala"],
  display: "swap",
  preload: false,
});

const description =
  "Portfolio of Senura Perera, a full stack developer in Colombo, Sri Lanka, building responsive web applications with React and Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://senuraperera.vercel.app"),
  title: {
    default: "Senura Perera | Full Stack Developer",
    template: "%s | Senura Perera",
  },
  description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} ${sinhala.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <Header />
        <PageScrollWrapper>{children}</PageScrollWrapper>
        <Footer />
        <NewYearPopup />
      </body>
    </html>
  );
}
