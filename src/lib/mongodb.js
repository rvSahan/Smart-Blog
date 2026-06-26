 import mongoose from 'mongoose'

 const MONGODB_URI = process.env.MONGODB_URI

 if(!MONGODB_URI){
    throw new Error(".env.local file ekata MONGODB_URI add karanna")
 }

 let cached = global.mongoose

 if(!cached){
    cached = global.mongoose = {conn:null,promise:null}
 }

 async function connectDB(){
    if(cached.conn) return cached.conn;

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URI, {
            bufferCommands: false,
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        // Clear the cached promise so the next call retries instead of
        // instantly re-throwing the same rejected promise
        cached.promise = null;
        throw e;
    }
    return cached.conn;
 }

 export default connectDB;