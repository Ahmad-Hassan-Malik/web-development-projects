import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'TechBlog | Next.js Assignment',
  description: 'A multi-page blog built with Next.js and Tailwind CSS.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        
        {/* Reusable Navbar */}
        <Navbar />

        {/* The current page is injected here */}
        <main className="max-w-4xl mx-auto px-4 pb-12">
          {children}
        </main>

      </body>
    </html>
  );
}