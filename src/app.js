import express, { json } from "express"
import cors from "cors";



const app  = express()

app.use(express.json({limit:"4mb"}))
app.use(cors())



app.get("/",(req,res)=>{
    res.send("Anant gupta doing some thing but can't do any thnig")
})







export default app

