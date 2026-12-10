import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 mb-8">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-indigo-600">
          TechBlog
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 font-semibold text-gray-700">
          <Link href="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-indigo-600 transition-colors">
            About
          </Link>
        </div>

      </div>
    </nav>
  );
}