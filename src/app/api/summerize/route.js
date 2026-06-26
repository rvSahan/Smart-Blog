import {GoogleGenAI} from "@google/genai"
import { NextResponse } from "next/server"


const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY})

export async function POST(request){
    try {
        const {content} = await request.json()

        if(!content){
            return NextResponse.json({error:"Didn't pass any content to summarize"},{status:400})
        }

        const response = await ai.models.generateContent({
            model:"gemini-2.5-flash",
            contents:`You are an expert editor. Summarize the following blog post content into 3-4 clear, impactful bullet points. 
      If the content is in Sinhala or Singlish, provide the summary in Sinhala. Otherwise, provide it in English.
      Here is the content: ${content}`
            
        })
        return NextResponse.json({summary:response.text})

    } catch (error) {
        console.log("Error summarizing blog:",error)
        return NextResponse.json({error:"Error summarizing blog"},{status:500}) 
    }
}