const mongoose = require("mongoose");


const bookIssueSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    bookId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Books"
    },
    bookIssueDate:{
        type:Date,
        default:Date.now
    }
})

const bookIssueModel = mongoose.model("bookIssue",bookIssueSchema);

module.exports = bookIssueModel;