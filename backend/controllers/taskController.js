import express from "express";
import Task from "../models/Task.js";
import User from "../models/User.js";

const taskRouter = express.Router();

taskRouter.post("/add", async (req, res) => {
  try {
    const { title, body, id } = req.body;
    if (!title || !body || !id) {
      return res
        .status(400)
        .json({ success: false, message: "All field required" });
    }
    const existUser = await User.findById( id );
    if (!existUser) {
      return res
        .status(400)
        .json({ success: false, message: "User is not exist" });
    }

    const newTask = await Task.create({ title, body, user: existUser._id });
    await existUser.task.push(newTask._id);
    await existUser.save();
    return res
      .status(200)
      .json({ newTask, success: true, message: "Task Added SuccesFully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

taskRouter.put("/update/:id", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    if (!title || !body || !email) {
      return res
        .status(400)
        .json({ success: false, message: "All field required" });
    }
    const id = req.params.id;
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "task not found" });
    }
    const existUser = await User.findOne({ email });
    if (!existUser) {
      return res
        .status(400)
        .json({ success: false, message: "User is not exist" });
    }

    const updateTask = await Task.findByIdAndUpdate(
      id,
      { title, body },
      { new: true }
    );
    return res
      .status(200)
      .json({ updateTask, success: true, message: "Task Update SuccesFully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

taskRouter.get("/alltask", async (req, res) => {
  try {
    const allTask = await Task.find().sort({createdAt:-1});
    if (!allTask) {
      return res
        .status(400)
        .json({ success: false, message: "task are not created" });
    }
    return res
      .status(200)
      .json({ allTask, success: true, message: "Get All Task" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

taskRouter.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const getTask = await Task.findById(id);
    if (!getTask) {
      return res.status(400).json({ success: false, message: "task are not found" });
    }
    return res.status(200).json({ getTask, success: true, message: "Get  Task" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

taskRouter.get("/getTask/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const getTask = await Task.find({user:id}).sort({createdAt:-1});
    if (!getTask) {
      return res.status(400).json({ success: false, message: "task are not found" });
    }
    return res.status(200).json({ getTask, success: true, message: "Get  Task" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

taskRouter.delete("/delete/:id", async (req, res) => {
  try {
    const  userId  = req.body._id;
    const taskId = req.params.id

    const existUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { task: taskId} },
      { new: true }
    );

    if (!existUser) {
      return res
        .status(400)
        .json({ success: false, message: "User is not exist" });
    }
    const deleteTask = await Task.findByIdAndDelete(taskId);
    return res
      .status(200)
      .json({ deleteTask, success: true, message: "Task Delete SuccesFully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

export default taskRouter;
