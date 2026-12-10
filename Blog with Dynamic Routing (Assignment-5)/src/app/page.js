import PostCard from '../components/PostCard';

// Notice this function is 'async'. This is a Server Component!
export default async function Home() {
  // 1. Fetch the data from the API (Next.js does this on the server)
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await response.json();

  // 2. Slice the first 9 posts so the page isn't too long
  const displayedPosts = posts.slice(0, 9);

  return (
    <div>
      <div className="text-center mb-10 mt-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Latest Articles</h1>
        <p className="text-gray-600">Read our latest thoughts on web development.</p>
      </div>

      {/* 3. Responsive Grid using Tailwind */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedPosts.map((post) => (
          <PostCard 
            key={post.id} 
            id={post.id} 
            title={post.title} 
            body={post.body} 
          />
        ))}
      </div>
    </div>
  );
}