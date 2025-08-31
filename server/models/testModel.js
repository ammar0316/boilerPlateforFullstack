const mongoose = require("mongoose")
const testSchema = new mongoose.Schema({
    test : String,
    uploadedTime : String,
    uploadedDate : String
})
module.exports = mongoose.model("testUpload" , testSchema)