const userModel = require("../models/user.model.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenModel = require("../models/tokenBlack.model.js")




async function Register(req,res){

    const {name ,email, password} = req.body;

    if(!name || !email || !password){

        return res.status(400).json({
            message:"Please enter all details"
        })
    }

    const user = await userModel.findOne({email});

    if(user){

        return res.status(400).json({
            message:"This user is alredy exist"
        })
    }

    const hashing = await bcrypt.hash(password,10);

    const newUser = await userModel.create({
        name,
        email,
        password:hashing
    });

    const token = jwt.sign({user:email._id},process.env.JWT_SECRET,{expiresIn:"3d"})

    res.cookie("token",token);

    res.status(200).json({
        message:"user register successfully",
        user:newUser
    })


}

async function Login(req,res){

    const {email, password} = req.body;

    if(!email || !password){

        return res.status(400).json({
            message:"Please enter all details"
        })
    }

    const user = await userModel.findOne({email});

    if(!user){

        return res.status(400).json({
            message:"This user is not exist"
        })
    }

    const checkPassword = await bcrypt.compare(password,user.password);

    if(!checkPassword){
        return res.status(400).json({
            message:"Password is incorrect"
        })
    }

    const token = jwt.sign({user:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})

    res.cookie("token",token);

    res.status(200).json({
        message:"user Login successfully",
        user:user
    })


}

async function Logout(req,res){

      const token = req.cookies.token || req.headers.authorization?.split("")[1]

    if(!token){
        return res.status(400).json({
            message:"token is not found"
        })
    }

    const decoded = jwt.verify(token,process.env.JWT_SECRET)

    const user = await userModel.findById(decoded.user)

    if(!user){
        return res.status(400).json({
            message:"This is not you token"
        })
    }

    req.user = user

    const blackToken = await tokenModel.create({
        token:token
    })

    res.clearCookie("token")
    //res.clearCookie("token")

    res.status(201).json({
        message:"Logout successfully",
        token:blackToken

    })
}



module.exports= {
    Register,
    Login,
    Logout
}