const bookModel = require("../models/book.model.js");
const userModel = require("../models/user.model.js")
const bookIssueModel = require("../models/bookissue.model.js")


async function createBook(req,res){

    try {
        const {title,author,totalBook , availableBook} = req.body;
    
        if(!title || !author || !totalBook || !availableBook){
    
            return res.status(400).json({
                message:"some thing not fill in book segment"
            })
        }

        const available = availableBook ?? totalBook

        if(availableBook > totalBook){

            return res.status(400).json({
                mrssage:"Just tel me jb book 10 hai to 111 book available kese kar rha hai laude"
            })
        }
    
        const book = await bookModel.create({
            title,
            author,
            totalBook,
            availableBook:available
        })
    
        res.status(200).json({
            messsage:"Book is crested successfully",
            book
        })
    } catch (error) {

        res.status(500).json({
            message:"Erroe hai babu",
            erroe:error
        })
        
    }
}

async function getAllBook(req,res){

   try {
     const books = await bookModel.find();
 
 
     res.status(201).json({
         message:"Your all book",
         books
    })


   } catch (error) {
    console.log("Yha to error nhi ana chahiye tha ",error)
    
   }
}

async function updateBookDetail(req,res){

    try {
        const {id} = req.params;
    
        const updateBook = await bookModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )
    
        if(!updateBook){
    
            return res.status(404).json({
                message:"This book is not found"
            })
        }

        
    
        res.status(200).json({
            message:"Book update successfully",
            book:updateBook
        })
    } catch (error) {

        console.log("Some thing is error", error)
        
    }


}

async function deleteBook(req,res){

    try {
        const {id} = req.params;
    
        if(!id){
            return res.status(401).json({
                message:"Please enter your book id"
            })
        }
    
        const deleted = await bookModel.findByIdAndDelete(id)
    
        res.status(200).json({
            message:"Book delete successfully"
        })
    } catch (err) {

        console.log("Some went worng in bookController delete ", err)
        
    }



}

async function getAllUser(req,res){

   try {
     const allUser = await userModel.find({role:"Student"});

     const totalUser = allUser.length
 
     res.status(200).json({
         message:"all student ",
         AllUser:totalUser,
         user:allUser
     })
   } catch (error) {

    console.log("some went worog ", error)
    
   }
}

//Brain of this project
async function bookIssue(req,res){

   try {
    const {email, bookId} = req.body;
 
    const user = await userModel.findOne({email});

    const book = await bookModel.findById(bookId)

    if(!user || !book){
        return res.status(404).json({
            message:"book or user some one is wrong or missing please check"
        })
    }

    if(book.availableBook <= 0){

        return res.status(400).json({
            message:"This book currently unavlable"
        })

    }
    

    const bookAlredysend = await bookIssueModel.findOne({
        userId:user._id,
        bookId:book._id
    })

    if(bookAlredysend){
        return res.status(400).json({
         message:"Bor have alredy one book"
        })
    }

    const sendBook = await bookIssueModel.create({
        userId:user._id,
        bookId:book._id

    })

    book.availableBook -=1;
    await book.save()


    res.status(200).json({
        message:"Book is send successfully",
        book:book.title,
        user:user.name
    })

   } catch (error) {

    console.log("some went wrong in book controller line 153",error)
    
   } 



}

async function booksfind(req,res){

    try {
        
        const {email} = req.body ; 

        const user = await userModel.findOne({email})

        if(!user){
            return res.status(400).json({
                message:"user is not found"
            })
        }

        const books = await bookIssueModel
        .find({userId:user._id})
        .populate("bookId","title")

        
        if(!books){
            return res.status(400).json({
                message:"This user don't have book"
            })
        }

        const title = books.map(b => b.bookId.title);

        res.status(200).json({
            message:"User all book",
            name:user.name,
            book:title,
            total:books.length
        })


    } catch (error) {

        console.log("some went rong in line 211 controller",error)
        
    }

    
}


module.exports = {
    createBook,
    getAllBook,
    updateBookDetail,
    deleteBook,
    getAllUser,
    bookIssue,
    booksfind
}