const mongoose = require ("mongoose");

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        unique:true,
        required:true
    },
    author:{
        type:String,
        unique:true,
        required:true  
    },
    totalBook:{
        type:Number,
        required:true
    },
    availableBook:{
        type:Number,
        required:true
    }

})

const bookModel = mongoose.model("Books",bookSchema);

module.exports = bookModel;