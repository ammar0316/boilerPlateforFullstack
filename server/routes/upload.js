const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const uploadRouter = express.Router();
const fileModel = require("../models/fileModel");
const uploadPath = path.join(__dirname, "..", "uploads");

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
uploadRouter.post("/upload", upload.single("file"), async (req, res) => {
  try {
  
    const uploadedImage = req.file ? req.file.filename : null;

    if (!uploadedImage) {
      throw new Error("No image received. Please try again.");
    }

    const uploadedRes = await fileModel.create({ 
      upload: uploadedImage ,
      uploadedTime: new Date().toLocaleTimeString(),
      uploadedDate : new Date().toLocaleDateString()

    });

    res.status(200).send({ message: "Image uploaded successfully!" });
  } catch (err) {
    console.error(err);
    res.status(400).send({ message: err.message });
  }
});

module.exports = uploadRouter;
