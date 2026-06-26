import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        await connectDB();
        const blogs =  await Blog.find().sort({createdAt:-1});
        return NextResponse.json(blogs)
    } catch (error) {
        console.log(error);
        return NextResponse.json({error:"Failed to load blogs"},{status:500})
    }
}

export async function POST(request){
    try {
        await connectDB();
        const {title,content,author} = await request.json();

        if(!title || !content){
            return NextResponse.json({error:"Title and Content Both Requied"},{status:'400'})
        }

        const newBlog = new Blog({
            title,
            content,
            author:author || "Anonymous"
        });

        await newBlog.save();
        return NextResponse.json({success:true,message:"Blog saved successfully"})
        
    } catch (error) {
        console.log("Blog Save Error:",error);
        return NextResponse.json({error:"Failed to Save Blog"},{status:500})
    }
}