const mongoose = require("mongoose")
const dbConnection = ()=>{
    mongoose.connect("mongodb://localhost:27017/boilerPlate")
    console.log("mongodb connected successfully!")
}
module.exports = dbConnection