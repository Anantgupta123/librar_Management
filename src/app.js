//All packages from download are import
const express = require("express")
const cookirParser = require("cookie-parser")


const app = express();


//use of all packges
app.use(express.json())
app.use(cookirParser())


//app api import here
const authRoute = require("./routes/auth.route.js")
const bookRoute = require("./routes/book.route.js")


//use of all api key here
app.use("/api/auth",authRoute)
app.use("/api/book",bookRoute)





module.exports = app