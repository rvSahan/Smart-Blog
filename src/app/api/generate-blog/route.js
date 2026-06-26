import {GoogleGenAI} from "@google/genai"
import { NextResponse } from "next/server"

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request){
    try {
        const {topic} = await request.json();

        if(!topic){
            return NextResponse.json({error:"Enter a Topic!"},{status:"400"})
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents:`You are a professional blog writer. Write a catchy blog post introduction and content about the following topic: "${topic}". 
                       Write it in a friendly and professional tone. If the topic is in Sinhala or Singlish, write the content in Sinhala. 
                       Otherwise, write it in English. Keep the response clean and ready to put into a text editor.`,
        })
        const blogContent = response.text;
        return NextResponse.json({content:blogContent});
    } catch (error) {
        console.log("AI Generation Error",error);
        return NextResponse.json({error:"Failed to generate blog content"},{status:500})
    }
}

// 