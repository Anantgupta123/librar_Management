const express = require("express");
const authMiddleware = require("../middleware/auth.middleware.js")
const bookController = require("../controllers/book.controller.js");
const { route } = require("./auth.route.js");



const router = express.Router();



router.post("/create",authMiddleware.verifyadmin, bookController.createBook);

router.get("/",authMiddleware.verifyUser,bookController.getAllBook)

router.patch("/:id",authMiddleware.verifyadmin,bookController.updateBookDetail)

router.delete("/:id",authMiddleware.verifyadmin,bookController.deleteBook)

router.get("/user",authMiddleware.verifyUser,bookController.getAllUser)

router.post("/send",authMiddleware.verifyadmin,bookController.bookIssue)

router.post("/getbook",authMiddleware.verifyUser,bookController.booksfind)



module.exports = router