const express = require("express");
const siginInRoutes = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const siginInSchema = require("../models/userSignInModel");
const validator = require("validator");
require("dotenv").config();
const KEY = process.env.KEY;

siginInRoutes.post("/signUp", async (req, res) => {
  try {
    const { userName, userEmail, userPassword } = req.body;

    console.log(userName, userEmail, userPassword);

    if (!validator.isEmail(userEmail)) {
      throw new Error("must be formal email or please insure @ include ");
    } else if (!validator.isStrongPassword(userPassword)) {
      throw new Error(
        "password must be strong or include a special case and must capital case"
      );
    }

    const hashPassword = await bcrypt.hash(userPassword, 10);
    console.log(hashPassword);
    const addUser = await siginInSchema.create({
      userName: userName,
      userEmail: userEmail,
      userPassword: hashPassword,
      signUpDate: new Date().toLocaleDateString(),
    });

    const token = await jwt.sign({ id: addUser._id }, KEY, {
      expiresIn: "1d",
    });
    res.cookie("token", token);
    res.status(200).send({
      message: "user sign in successfully ",
      user: addUser,
    });
  } catch (err) {
    console.log(err);
    res.status(401).send(err.message);
  }
});

// for logIn logoic
siginInRoutes.post("/signIn", async (req, res) => {
  try {
    const { userEmail, userPassword } = req.body;

    if (!userEmail || !userPassword) {
      return res.status(400).send({message:"All fields are required."});
    }

    if (!validator.isEmail(userEmail)) {
      return res.status(400).send({message:"Enter a valid email."});
    }

    const existingUser = await siginInSchema.findOne({ userEmail });
    if (!existingUser) {
      return res.status(404).send({message:"User not found."});
    }

    const isMatch = await bcrypt.compare(
      userPassword,
      existingUser.userPassword
    );
    if (!isMatch) {
      return res.status(401).send({message:"Invalid password."});
    }

    const token = jwt.sign({ id: existingUser._id }, KEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      expiresIn: "1d",
    });

    res.status(200).send({message: "User signed in successfully!"});
  } catch (err) {
    console.log("SignIn error:", err.message);
    res.status(401).send("Login failed.");
  }
});

//  Log out route
siginInRoutes.get("/logout", (req, res) => {
  try {
    const isCookie = req.cookies.token;
    if (!isCookie) {
      throw new Error("User is not logged in. Please log in first.");
    }

   
    res.clearCookie("token");

    res.send({ message: "User logged out successfully." });
  } catch (err) {
    res.send({ message: err.message });
  }
});


module.exports = siginInRoutes;
