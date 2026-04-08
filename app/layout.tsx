import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planify - Smart Calendar",
  description: "Interactive Smart Calendar with Notes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100">
        
        {/* App Header */}
        <header className="text-center py-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Planify - Smart Calendar
          </h1>
        </header>

        {/* Main Content */}
        <main className="px-4">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center py-4 text-gray-500 text-sm">
          © 2026 Planify — Smart Calendar
        </footer>

      </body>
    </html>
  );
}