import React, { useEffect } from "react";
import { useState } from "react";
import { Link,useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState({ title: "", body: "" });

  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const response = await axios.put(
          `http://localhost:2000/task/update/${id}`,input
        );
        navigate('/todo')
  };


  const fetchUser = async () => {
    const response = await axios.get(
          `http://localhost:2000/task/${id}`
        );
        console.log(response.data.getTask)
        setInput(response.data.getTask)
  }

  useEffect(() => {
  fetchUser();
}, [id]);


  return (
    <div>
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
              Update Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Update;
