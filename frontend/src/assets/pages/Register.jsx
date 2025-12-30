import React, { use, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios"
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';


const Register = () => {
  

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:""
  });

  const changeHandler = (e) =>{
    setFormData((prev) => ({...prev,[e.target.name]:e.target.value}))
    // setFormData((prev) => ({...prev,[e.target.name]:e.target.value}))
    // setFormData(...formData,{[e.target.name]:e.target.value})
  }

  const handleRegister = async(e) => {
    e.preventDefault();
        try {
          await axios
          .post("http://localhost:2000/user/register",formData)
          .then((response)=>{
            if(response.data.success){
              toast.success(response.data.message)
              navigate("/login")         
            }else{
              toast.error(response.data.message);
            }
          });
        } catch (error) {
          toast.error(error)
        }
      setFormData({name:"",email:"",password:""});
  };

  return (
    <>
      <Navbar/>
      <div className="min-h-screen flex items-center justify-center bg-white p-4 mt-10">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-red-600 mb-6 text-center">Register</h1>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block mb-1 text-red-600 font-medium">Name</label>
            <input
              type="text"
              name='name'
              value={formData.name}
              onChange={changeHandler}
              className="w-full px-4 py-2 border border-red-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-red-600 font-medium">Email</label>
            <input
              type="email"
              name='email'
              value={formData.email}
              onChange={changeHandler}
              className="w-full px-4 py-2 border border-red-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-red-600 font-medium">Password</label>
            <input
              type="password"
              name='password'
              value={formData.password}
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
            Register
          </button>
        </form>
        <p className="mt-4 text-red-600 text-center">
          Not have an account? <span className="underline cursor-pointer"><Link to = "/login">Login</Link></span>
        </p>
      </div>
    </div>
    </>
    
  );
};

export default Register;
