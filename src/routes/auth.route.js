const express = require("express");
const authController = require("../controllers/auth.controller.js")

const router = express.Router()


router.post("/register",authController.Register)

router.post("/login",authController.Login)

router.post("/logout",authController.Logout)





module.exports = router