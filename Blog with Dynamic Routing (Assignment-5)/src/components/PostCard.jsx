import Link from 'next/link';

export default function PostCard({ id, title, body }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-3 capitalize">
        {title}
      </h2>
      <p className="text-gray-600 mb-6 flex-grow line-clamp-3">
        {body}
      </p>
      
      {/* Link to the dynamic route we will build next */}
      <Link 
        href={`/posts/${id}`} 
        className="text-indigo-600 font-semibold hover:text-indigo-800 self-start"
      >
        Read More &rarr;
      </Link>
    </div>
  );
}