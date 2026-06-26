'use client';

import { useState } from "react";
import ReactMarkdown from 'react-markdown';

export default function Summerizer({ blogContent }) {
    const [summery, setsummery] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const handleSummerize = async () => {
        setIsLoading(true)

        try {
            const res = await fetch("/api/summerize", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ content: blogContent })
            })

            const data = await res.json()
            if (data.summary) {
                setsummery(data.summary)
            } else {
                alert(data.error || "Error summerize article")
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong!")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="mt-8 pt-6 border-t border-gray-200">
            <button
                onClick={handleSummerize}
                disabled={isLoading}
                style={{
                    background: isLoading ? '#9ca3af' : 'linear-gradient(to right, #f59e0b, #f97316)',
                    color: 'white',
                    padding: '10px 20px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    fontSize: '14px',
                    border: 'none',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.6 : 1,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                    transition: 'all 0.2s',
                    marginBottom: '16px',
                }}
            >
                {isLoading ? '✨ Summarizing...' : '✨ Summarize Article with AI'}
            </button>

            {summery && (
                <div style={{ marginTop: '16px', padding: '20px', backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px' }}>
                    <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-1">AI Quick Summary:</h3>
                    <div className="text-amber-950 text-sm leading-relaxed font-sans">
                        <ReactMarkdown>{summery}</ReactMarkdown>
                    </div>
                </div>
            )}
        </div>
    )
}