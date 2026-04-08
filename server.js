import dotenv from "dotenv";
import app from "./src/app.js"
import connectDB from "./src/db/db.js"
import http from "http"

dotenv.config()
connectDB()


app.listen(3000 ,()=>{
    console.log("Server is created to successfully")
})