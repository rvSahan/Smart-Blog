import AudioPlayer from "@/components/AudioPlayer";
import Summerizer from "@/components/Summerizer";
import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from 'react-markdown';

async function getSingleBlog(id) {
    try {
        await connectDB();

        const blog = await Blog.findById(id);
        return blog;

    } catch (error) {
        console.log("Error fetching single blog:", error);
        return null;
    }
}

export default async function ({ params }) {
    const { id } = await params;
    const post = await getSingleBlog(id);

    if (!post) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-950 pb-12">
            <nav className="bg-white shadow-sm border-b mb-8">
                <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        SmartBlog
                    </Link>
                    <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            <main className="max-w-3xl mx-auto px-4 bg-white p-8 rounded-lg shadow-sm border">
                <header>
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{post.title}</h1>
                    <div className="text-sm text-gray-500">
                        <span>By <span className="font-medium text-gray-700">{post.author}</span></span>
                        <span className="mx-2">•</span>
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                </header>

                <div className="mt-6">
                    <AudioPlayer text={post.content} />
                </div>

                <div className="py-10 prose max-w-none text-gray-800">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>

                <Summerizer blogContent={post.content}/>

            </main>
        </div>
    )

}