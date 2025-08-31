const mongoose = require("mongoose")
 const signInSchema = new mongoose.Schema({
    userName : String,
    userEmail : String,
    userPassword : String, 
    signUpDate : String
})
module.exports = mongoose.model("userSignIn" , signInSchema)