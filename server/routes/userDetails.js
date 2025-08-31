const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const userUploadRouter = express.Router();
const userDetails = require("../models/userDetailsModels");
const uploadPath = path.join(__dirname, "..", "userFile");

// to set multer
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

// Route for uploading file
userUploadRouter.post("/details", upload.single("file"), async (req, res) => {
  try {
    console.log("userDetails api hited");
    
    const uploadedImage = req.file?.filename;
    const {userName , userGender} = req.body;
    console.log(userName, userGender);

    if (!uploadedImage) {
      throw new Error("there somthing went wrong . Please try again.");
    }

    const userResponse = await userDetails.create({
      userName,
      userGender,
      userUpload: uploadedImage,
      uploadedTime: new Date().toLocaleTimeString(),
      uploadedDate: new Date().toLocaleDateString(),
    });

    res.status(200).send({ message: "user details uploaded successfully!" , user : userResponse });
  } catch (err) {
    console.error(err);
    res.status(400).send({ message: err.message });
  }
});
userUploadRouter.get("/get", async(req, res)=>{
    const userFound = await userDetails.find({})
    res.status(200).send({user:userFound})
})


module.exports = userUploadRouter;
