const mongoose = require("mongoose");


const tokenBlacklistedSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"This is required"],
        unique:[true,"This is alredy have"]
    }
},
{timestamps:true})

const tokenModel = mongoose.model("token",tokenBlacklistedSchema);

module.exports = tokenModel;