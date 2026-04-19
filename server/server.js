const express=require('express')
const mongoose = require("mongoose");
const College = require("./models/College");
require("dotenv").config();

const app=express();
const cors=require('cors')


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));
app.use(cors());
app.use(express.json())


app.post('/api/contact',(req,res)=>{
    console.log(req.body)
    res.json({message:"hey its working"})
})

app.get("/api/colleges", async (req, res) => {
  try {
    const colleges = await College.find();
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/colleges", async (req, res) => {
  try {
    const newCollege = new College(req.body);
    await newCollege.save();
    res.json(newCollege);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//delete
app.delete("/api/colleges/:id", async (req, res) => {
  try {
    await College.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/api/colleges/:id", async (req, res) => {
  try {
    const updated = await College.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


//fetching the college
app.get("/api/colleges/:id", async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    res.json(college);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000,()=>{
    console.log("server running")
})

