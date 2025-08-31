
const jwt = require("jsonwebtoken")
const userSignInModel = require("../models/userSignInModel")
require("dotenv").config();
const KEY = process.env.KEY

const userAuth =  async (req, res ,next) => {
  try {
    const {token} = req.cookies
    if(!token){
        return res.status(401).send("logion first")
    }
    const decodedObj = await jwt.verify(token , KEY)
    // console.log(decodedObj)

    const {id} = decodedObj
    const user  = await userSignInModel.findById(id);
    if(!user){
        return res.status(401).send("user not found")
    }
    req.user = user
    next()

  } catch (err) {
    res.status(401).send("user is not sign in")
  }
}
module.exports = {
    userAuth
}
