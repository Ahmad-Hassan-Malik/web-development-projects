export const metadata = {
  title: 'About Us | TechBlog',
  description: 'Learn more about the TechBlog project.',
};

export default function AboutPage() {
  return (
    <div className="mt-10 p-8 bg-white rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold text-indigo-600 mb-4">About TechBlog</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        This is a multi-page application built for my practise projects. 
        It uses the Next.js App Router, Server Components, and Tailwind CSS.
      </p>
      <p className="text-gray-700 leading-relaxed">
        The data on the homepage is fetched from the Json API.
      </p>
    </div>
  );
}