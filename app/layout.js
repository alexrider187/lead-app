import "./globals.css";
import Link from "next/link"

export const metadata = {
  title: "Lead App",
  description: "A simple next.js app for learning",
};

export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <nav className="p-4 bg-gray-100 flex gap-6">
          <Link href="/" className="text-blue-600 hover:underline">Home</Link>
          <Link href="/about" className="text-blue-600 hover:underline">About</Link>
          <Link href="/blog" className="text-blue-600 hover:underline">Blog</Link>
          <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
        </nav>

        <main className="min-h-screen p-6">
          {children}
        </main>

        <footer className="p-4 bg-gray-700 text-center">
          @ {new Date().getFullYear()} LeadApp-All rights reserved.
        </footer>
      </body>
    </html>
  )
}