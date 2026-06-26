'use client'

import { useEffect, useState } from "react"

export default function AudioPlayer({ text }) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [synth, setSynth] = useState(null)

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setSynth(window.speechSynthesis)
        }

        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [])

    const handleSpeech = () => {
        if (!synth) return

        if (isPlaying) {
            synth.cancel()
            setIsPlaying(false)
        } else {
            const plainText = text.replace(/[#*`_]/g, '');

            const utterance = new SpeechSynthesisUtterance(plainText)

            const voices = synth.getVoices()
            const englishVoice = voices.find(v => v.lang.startsWith('en')) || voices[0];
            if (englishVoice) utterance.voice = englishVoice;

            utterance.onend = () => setIsPlaying(false)
            utterance.onerror = () => setIsPlaying(false);

            synth.speak(utterance)
            setIsPlaying(true)
        }
    }

    return (
        <div className="mb-6 flex items-center gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <button
                onClick={handleSpeech}
                style={{
                    backgroundColor: isPlaying ? '#dc2626' : '#059669',
                    color: 'white',
                    padding: '10px 20px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    fontSize: '14px',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                }}
            >
                {isPlaying ? '⏸️ Pause Listening' : '🔊 Listen to Article'}
            </button>
            <div className="text-xs text-gray-500">
                {isPlaying ? (
                    <p style={{ color: '#059669', fontWeight: '500' }}>🤖 AI is reading the article for you...</p>
                ) : (
                    <p>Don't have time to read? Click the button to listen to this article.</p>
                )}
            </div>
        </div>
    )
}