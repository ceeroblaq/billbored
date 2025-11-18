import type { Metadata } from "next";
import { Inter, Righteous } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const righteous = Righteous({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-righteous'
});

export const metadata: Metadata = {
  title: "BILLBORED - Your Music Chart Hub",
  description: "Explore Billboard-style charts powered by Spotify. Discover hot tracks across all genres.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${righteous.variable} font-sans antialiased bg-black text-white`}>
        <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
          <Header />
          <main>
            {children}
          </main>
          <footer className="border-t border-gray-800 mt-20">
            <div className="container mx-auto px-4 py-8">
              <div className="text-center text-gray-500 text-sm">
                <p className="mb-2">
                  Powered by <span className="text-green-500 font-bold">Spotify API</span>
                </p>
                <p>
                  &copy; 2025 BILLBORED. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
