const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

router.get("/",auth, async(req,res)=>{

const tasks = await Task.find();

res.json(tasks);

});

router.post("/",auth, async(req,res)=>{

const {title,description} = req.body;

const task = new Task({
title,
description
});

await task.save();

res.json(task);

});

router.delete("/:id",auth, async(req,res)=>{

await Task.findByIdAndDelete(req.params.id);

res.json({message:"Task Deleted"});

});

module.exports = router;