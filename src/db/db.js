const mongoose = require("mongoose");

async function connectDB(){

   try {
     await mongoose.connect(process.env.MONGO_URI)

     console.log("connect to DB")

   } catch (error) {

    console.log("Note connected to data base ",error)
    
   }
}

module.exports = connectDB