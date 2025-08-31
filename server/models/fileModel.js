const mongoose = require("mongoose")
const fileSchema = new mongoose.Schema({
    upload : String,
    uploadedTime : String,
    uploadedDate : String
})
module.exports = mongoose.model("uploadedFile" , fileSchema)