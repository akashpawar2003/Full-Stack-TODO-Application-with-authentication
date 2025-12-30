import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import { useDispatch } from 'react-redux';
import { authActions } from '../../store';

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: "", password: "" });

  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:2000/user/login",
        input
      );

      if (!response.data.success) {
        toast.error(response.data.message);
        return;
      }
      toast.success(response.data.message);
      sessionStorage.setItem("id",response.data.userExist._id)
      dispatch(authActions.login())
      navigate("/todo");
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Server error");
      } else {
        toast.error("Network error, backend not reachable.");
      }
    }
    setInput({ email: "", password: "" });
  };

  return (
    <>
      <Navbar/>
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-red-600 mb-6 text-center">
          Login
        </h1>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block mb-1 text-red-600 font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={input.email}
              onChange={changeHandler}
              className="w-full px-4 py-2 border border-red-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-red-600 font-medium">
              Password
            </label>
            <input
              name="password"
              type="password"
              value={input.password}
              onChange={changeHandler}
              className="w-full px-4 py-2 border border-red-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-red-600 text-white py-2 rounded hover:bg-red-700 transition-colors"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-red-600 text-center">
          Already have an account?{" "}
          <span className="underline cursor-pointer">
            <Link to="/register ">Register</Link>
          </span>
        </p>
      </div>
    </div>
    </>
  );
};

export default Login;
