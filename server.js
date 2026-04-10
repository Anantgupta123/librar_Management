const dotenv = require("dotenv")
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js")


dotenv.config()

connectDB()

app.listen(3000,()=>{
    console.log("Server is connected to send")
})