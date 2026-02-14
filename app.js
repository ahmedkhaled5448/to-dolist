require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

async function dbconnection() {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("connected!");
    } catch (error) {
        console.log(error);
    }
}

dbconnection();

const Task = require("./models/task");

app.post("/api/tasks", async (req, res) => {
    try {

        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                msg: "Title is required"
            });
        }

        const newTask = await Task.create({ title });

        res.status(201).json({
            msg: "Task created successfully",
            data: newTask
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Server error" });
    }
});

app.get("/api/tasks", async (req, res) => {
    try {

        const tasks = await Task.find();

        res.json({
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Server error" });
    }
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});