import Link from 'next/link';

// 1. FIXED: Await the params in generateMetadata
export async function generateMetadata({ params }) {
  const { id } = await params; // <-- Unwrap the Promise here

  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await response.json();

  return {
    title: `${post.title} | TechBlog`,
    description: post.body.substring(0, 150),
  };
}

// 2. FIXED: Await the params in the Page component
export default async function PostPage({ params }) {
  const { id } = await params; // <-- Unwrap the Promise here too

  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  
  if (!response.ok) {
    return <div className="text-center mt-20 text-red-500">Post not found!</div>;
  }

  const post = await response.json();

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-6 inline-block font-semibold">
        &larr; Back to Home
      </Link>
      
      <article className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 capitalize">
          {post.title}
        </h1>
        
        <p className="text-gray-600 leading-relaxed text-lg">
          {post.body}
        </p>
      </article>
    </div>
  );
}