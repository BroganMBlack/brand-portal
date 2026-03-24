import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { getSiteConfig, getAllCategories, getSalesCollateralSections } from "@/lib/assets";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = getSiteConfig();
  return {
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = getSiteConfig();
  const categories = getAllCategories();
  const salesSections = getSalesCollateralSections();
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="min-h-screen bg-gray-50 antialiased">
        <Header siteName={site.name} categories={categories} salesSections={salesSections} />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer version={site.version} lastUpdated={site.lastUpdated} />
      </body>
    </html>
  );
}
