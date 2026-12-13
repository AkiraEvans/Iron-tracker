import express from "express";

const ironTracker = express()

ironTracker.use(express.json);

ironTracker.get("/", (req,res) =>{
    res.send("Welcome to Iron Tracker");
});

export default ironTracker;