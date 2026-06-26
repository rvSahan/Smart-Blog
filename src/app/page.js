import connectDB from "@/lib/mongodb"
import Blog from "@/models/Blog";
import Link from "next/link"

export const dynamic = 'force-dynamic'

async function getPosts() {
  try {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 })
    return blogs
  } catch (error) {
    console.log("Failed to fetch blogs", error);
    return []
  }
}

export default async function Home() {
  const blogs = await getPosts()

  return (
    <div className="min-h-screen bg-gray-50 text-gray-950">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">SmartBlog</h1>
          <Link href={'/create'} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium transition-colors">Write a Blog </Link>
        </div>

      </nav>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Latest Articles</h2>
        <div className="space-y-8">
          {blogs.length === 0 ? (
            <p className="text-center text-gray-500 py-10">No Posts yet...</p>
          ) : (
            blogs.map((post) => (
              <article key={post._id.toString()} className="p-6 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                <span className="text-xs text-gray-500">{post.createdAt.toLocaleDateString()} • By {post.author}</span>
                <Link href={`/blog/${post._id}`}>
                  <h3 className="text-xl font-semibold text-gray-900 mt-1 mb-2 hover:text-blue-600 cursor-pointer">{post.title}</h3>
                </Link>
                <p className="text-gray-600 text-sm mb-4">{post.content.substring(0, 100) + "....."}</p>
                <Link href={`/blog/${post._id}`} className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-block">
                  Read Full Article →
                </Link>            
              </article>
            )))}

        </div>
      </main>

    </div>
  )
}