
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const Student = require("./models/Student");

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/collegeDB");

app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/students", async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
});

app.get("/students", async (req, res) => {
  res.json(await Student.find());
});

app.get("/students/:id", async (req, res) => {
  res.json(await Student.findById(req.params.id));
});

app.put("/students/:id", async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.sendStatus(200);
});

app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.sendStatus(200);
});

app.listen(3000, ()=>console.log("http://localhost:3000"));
