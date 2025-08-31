const express = require("express")
const app = express()
const cors = require("cors")
const dbConnection = require("./db/dbConnection")
const siginInRoutes = require("./routes/signInRoute")
const userProfileRouter = require("./routes/userProfile")
const uploadRouter = require("./routes/upload")
const testRouter = require("./routes/test")
const userUploadRouter = require("./routes/userDetails")
const cookieParser = require("cookie-parser");

const path = require("path");
dbConnection()
app.use(cookieParser());
app.use(express.json())
app.use(cors(
    { origin: "http://localhost:5173", 
    credentials: true,}
))

// Serve images from userFile folder
app.use("/userFile", express.static(path.join(__dirname, "userFile")));
// this is router section

app.use("/router",siginInRoutes)
app.use("/userProfile" , userProfileRouter)
app.use("/file", uploadRouter )
app.use("/check", testRouter)
app.use("/user", userUploadRouter)



app.listen(3000, ()=>{
    console.log("server is listening on 3000 ")
})