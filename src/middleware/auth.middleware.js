const userModel = require("../models/user.model.js")
const jwt = require("jsonwebtoken")
const tokenModel = require("../models/tokenBlack.model.js")

async function verifyUser(req,res,next){

    try {

        const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

        if(!token){

            return res.status(401).json({
                message:"Laude kbhi try kiya hai login ya rigster karna "

            })
        }

        const  blackToken = await tokenModel.findOne({token})

        if(blackToken){

            return res.status(401).json({
                message:"Bhai mere ye account wala bnada logout ho chuka hai"
            })
        }



        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.user);

        if(!user){
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user

        next()
        
    } catch (err) {
        console.log("Somewent wrong in middleware",err)
        
    }
}

async function verifyadmin(req,res,next){

    try {

        const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

        if(!token){

            return res.status(403).json({
                message:"Laude kbhi try kiya hai login ya rigster karna "

            })
        }

        const  blackToken = await tokenModel.findOne({token})

        if(blackToken){

            return res.status(400).json({
                message:"Bhai mere ye account wala bnada logout ho chuka hai"
            })
        }



        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        const user = await userModel.findById(decoded.user);

        if(!user){
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user

        const power = req.user.role;

        if(power !== "Admin"){

            return res.status(403).json({
                message:"Student can not have Admin side access"
            })

        }

        next()
        
    } catch (err) {
        console.log("Somewent wrong in middleware",err)
        
    }
}


module.exports = {
    verifyUser,
    verifyadmin
}