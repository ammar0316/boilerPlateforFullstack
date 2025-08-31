const mongoose = require("mongoose")
const userModalSchema = new mongoose.Schema({
    userName : String,
    userGender : String,
     userUpload : String,
    uploadedTime : String,
    uploadedDate : String
})
module.exports = mongoose.model("userModal" , userModalSchema)