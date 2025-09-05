const posts = {
  "hello-next": {
    title: "Hello Next.js",
    content: "This is our first blog post built with dynamic routes.",
  },
  "seo-magic": {
    title: "SEO Magic with Next.js",
    content: "Learn how Next.js gives you superpowers for SEO.",
  },
  "fast-sites": {
    title: "Build Fast Sites in 2 Days",
    content: "Yes, it's possible with Next.js + Supabase + Vercel.",
  },
};

export default function Post({ params }) {
  const post = posts[params.slug];

  if (!post) {
    return <h1 className="p-6 text-red-500">404 | Post not found</h1>;
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4 text-gray-700">{post.content}</p>
    </main>
  );
}
