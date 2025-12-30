import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    unique:true
  },
  email:{
    type:String,
    required:true
  },
  password:{
    type:String,
    required:true
  },
  task:[
      {
        type:mongoose.Types.ObjectId,
        ref:"Task"
      }
    ]
},{timestamps:true})

const User = mongoose.model("User",userSchema);

export default User;
