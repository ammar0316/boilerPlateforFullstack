const express = require("express");
const testRouter = express.Router();
const testSchema = require("../models/testModel");

testRouter.post("/test", async (req, res) => {
  const { test } = req.body;

  if (!test) {
    return res
      .status(400)
      .json({ message: "Test is not added something went wrong" });
  }
  const added = await testSchema.insertOne({
    test: test,
    uploadedTime: new Date().toLocaleTimeString(),
    uploadedDate: new Date().toLocaleDateString(),
  });


  res.status(201).json({ message: "Post added successfully", addData: added });
});
testRouter.put("/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { test } = req.body;
    const findData = await testSchema.findById(id);
    if (!findData) {
      throw new Error("data is not found ");
    } else {
      const updateData = await testSchema.updateOne({
        test,
      });
      res
        .status(200)
        .send({ message: "data updated succssfully!!", users: findData });
    }
  } catch (error) {
    res.status(400).send({ message: error });
  }
});
testRouter.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id)
    if (!id) {
      throw new Error("Id Not found");
    }
    const deleteData = await testSchema.deleteOne({_id : id});
    res.status(200).send({ message: "data deleted successfully!" });
  } catch (error) {
    res.status(401).send({ message: error });
  }
});

testRouter.get("/get", async (req, res) => {
  try {
    const added = await testSchema.find();
    res.status(201).json({ addData: added });
  } catch (error) {
    res.send(error);
  }
});
module.exports = testRouter;
