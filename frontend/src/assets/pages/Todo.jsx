import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TodoCard from "./TodoCard";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../../store";
import axios from "axios";

const Todo = () => {
  const idUser = sessionStorage.getItem("id");
  const navigate = useNavigate()
  const [input, setInput] = useState({ title: "", body: "" });
  const [array, setArray] = useState([]);

  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const updateTask = (id) => {
    console.log(id)
    // navigate("/update");
    console.log(array.getTask[id]._id);
  }

  const deleteTask = async (id) => {
    if (idUser) {
      try {
        const response = await axios.delete(
          `http://localhost:2000/task/delete/${id}`,
          {
            data: {
              _id: idUser,
            },
          }
        );
        toast.success(response.data.message);
        // setArray(...array)
      } catch (error) {
        console.log(error);
      }
    }else{
      toast.error("Ypu have to login")
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      if (idUser) {
        const response = await axios.post("http://localhost:2000/task/add", {
          title: input.title,
          body: input.body,
          id: idUser,
        });
        const data = response.data;
        // setArray([...array,data])
        toast.success(response.data.message);
        setInput({ title: "", body: "" });
      } else {
          toast.error("You have To Login")
          navigate("/login")
        // setArray([...array, input]);
        // console.log(array);
        // toast.success("Task Added");
        // setInput({ title: "", body: "" });
        // console.log(response.data);
      }
    } catch (error) {
      console.log("Backend error:", error.response?.data);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `http://localhost:2000/task/gettask/${idUser}`
        );
        setArray(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, [handleRegister]);

  return (
    <>
      <Navbar />

      <div className="h-100 flex items-center justify-center bg-white p-4">
        <div className="w-[1/2] max-w-md bg-white rounded-lg shadow-lg">
          <form onSubmit={handleRegister} className="space-y-2">
            <div>
              <input
                type="text"
                value={input.title}
                name="title"
                onChange={changeHandler}
                className="w-full px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                placeholder="Enter your title"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-red-600 font-medium"></label>
              <input
                type="text"
                value={input.body}
                name="body"
                onChange={changeHandler}
                className="w-full px-4 py-2  rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                placeholder="Enter your body"
                required
              />
            </div>

            <button
              type="submit"
              className=" cursor-pointer w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition-colors"
            >
              Add Task
            </button>
          </form>
        </div>
      </div>
      <TodoCard Tasks={array.getTask} deleteTask={deleteTask} updateTask = {updateTask} />
    </>
  );
};

export default Todo;
