const express = require("express");
const userProfileRouter = express.Router();
const {userAuth }= require("../middleware/middleware")
userProfileRouter.get("/profile",userAuth , async(req , res)=>{
    try{
        res.status(200).send("hi welcome this is profile user you are logIn")
    }catch(err){
        res.status(401).send("user are not logIn")
    }
})
module.exports = userProfileRouter