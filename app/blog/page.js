import Link from "next/link";

const posts = [
  { slug: "hello-next", title: "Hello Next.js"},
  {slug: "seo-magic", title: "SEO Magic with Next.js"},
  {slug: "fast-sites", title: "Build fast sites in 2 days"},
];

export default function Blog() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Blog</h1>
         <ul className="list-disc pl-6 space-y-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}