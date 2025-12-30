import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRouter from "./controllers/userController.js";
import taskRouter from "./controllers/taskController.js";


const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use("/user",userRouter);
app.use("/task",taskRouter);

const db = async(req,res) => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/todo")
    console.log("database is connected")
  } catch (error) {
    return res.status(400).json({success:false,message:error.message})
  }
}



app.listen(2000,()=>{
  console.log("Server is Listening")
  db();
})
