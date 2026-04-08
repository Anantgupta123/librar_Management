import mongoose from "mongoose";

async function connectDB(){

    try{
        await mongoose.connect(process.env.MONGO_URI)

        CONSOLE.LOG("Server is connected to data base")
    } catch (err){
        console.log("Somethis is wrong in data base",err)

    }
}

export default connectDB;