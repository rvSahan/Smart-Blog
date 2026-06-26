'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateBlog() {

    const [topic, setTopic] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isPublishing, setIsPublishing] = useState(false);
    const router = useRouter();

    const GenerateBlogWithAi = async () => {
        if (!topic) return alert("Please Enter a Topic First!")

        setIsLoading(true);
        setContent("Creating....");

        try {
            const res = await fetch("/api/generate-blog", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ topic })
            })

            const data = await res.json()

            if (data.content) {
                setContent(data.content)
            } else {
                alert(data.error)
            }

        } catch (error) {
            console.log("Error generating blog:", error);
            alert("Error occurred while creating blog!");
        } finally {
            setIsLoading(false);
        }
    }

    const publishBlogPost = async () => {
        if (!topic || !content) return alert("Title and Content are mandatory!");

        setIsPublishing(true);

        try {
            const res = await fetch('/api/blogs', {
                method: "POST",
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    title: topic,
                    content: content,
                    author: author || "Anonymous"
                })

            });

            const data = await res.json()
            if (data.success) {
                alert("Post posted successfully!")
                router.push("/");
                router.refresh()
            } else {
                alert(data.error)
            }
        } catch (error) {
            alert("Couldn't Publish Blog post");
            console.log(error)

        } finally {
            setIsPublishing(false)
        }
    }

    return (
        <main className=" min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className=" max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h2 className=" text-3xl font-bold text-gray-900 mb-6 text-center">Smart AI Blog Creator</h2>

                <div className=" mb-6">
                    <label className=" block text-sm font-medium text-gray-700 mb-2">Blog Topic/Title</label>
                    <div className=" flex gap-3">
                        <input
                            type="text"
                            placeholder="Please Enter Blog Topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className=" flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 "
                        />
                        <button
                            onClick={GenerateBlogWithAi}
                            disabled={isLoading}
                            className={`px-5 py-3 rounded-md text-white font-medium transition-colors ${isLoading ? 'bg-gray400 cursor-not-allowed' : 'bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700'}`}
                        >
                            {isLoading ? 'Creating...' : 'Generate Blog'}
                        </button>

                    </div>
                </div>

                <div className="mb-6">
                    <label className=" block text-sm font-medium text-gray-700 mb-2">Author Name</label>
                    <input
                        type="text"
                        placeholder="Your Name (e.g., Sahan Dev)"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />

                </div>

                <div className=" mb-6">
                    <label className=" block text-sm font-medium text-gray-700 mb-2">Blog Content</label>
                    <textarea
                        rows={'12'}
                        placeholder="Write your blog post here ..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                </div>

                <div className=" flex justify-end">
                    <button
                        onClick={publishBlogPost}
                        disabled={isPublishing}
                        className={`px-6 py-3 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition-colors shadow ${isPublishing ? 'opacity-50 cursor-not-allowed' : ''
                            }`}                    >
                        {isPublishing ? 'Publishing...' : 'Publish Blog'}
                    </button>
                </div>
            </div>
        </main>
    )


}