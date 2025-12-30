import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from 'react-redux';
import { authActions } from "../../store";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const isLoggedIn = useSelector((state)=>state.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const logOut = () =>{
    alert("You want logOut This Acoount");
    dispatch(authActions.logout())
    sessionStorage.clear("id");
    navigate("/")
  }

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-800 cursor-pointer">
          <Link to="/">TODOAPP</Link>
        </h1>

        <ul className="hidden md:flex space-x-8 text-lg font-medium text-gray-700">
          <Link to="/">
            <li className="hover:text-red-600 cursor-pointer">Home</li>
          </Link>
          <Link to="/todo">
            <li className="hover:text-red-600 cursor-pointer">TODO</li>
          </Link>
          <Link to="/about">
            <li className="hover:text-red-600 cursor-pointer">About</li>
          </Link>
        </ul>

        <div className="flex flex-row gap-2">
        {!isLoggedIn &&
        <>
          <button className="hidden md:block bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer">
            <Link to="/login">Login</Link>
          </button>
          <button className="hidden md:block bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer">
            <Link to="/register">SignIn</Link>
          </button>
        </>
        }
        {isLoggedIn && 
        <>
          <button className="hidden md:block bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 cursor-pointer" onClick={logOut}>
            <Link to="/">logOut</Link>
          </button>
        </>
        }
          
          
        </div>

        <button
          className="md:hidden text-gray-800 text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <div className="text-red-500 cursor-pointer">✖</div> : <div className="text-red-500 cursor-pointer">☰</div> }
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-md px-6 pb-4">
          <ul className="flex flex-col space-y-4 text-lg text-gray-700">
            <li className="hover:text-red-600 cursor-pointer"><Link to="/">Home</Link></li>
            <li className="hover:text-red-600 cursor-pointer"><Link to="/todo">ToDO</Link></li>
          {!isLoggedIn ? 
            <li className="hover:text-red-600 cursor-pointer"><Link to="/about">login</Link></li> :
            <li className="hover:text-red-600 cursor-pointer"><Link to="/about">logOut</Link></li>
            }
          </ul>

          <button className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
            <Link to="/login">Log In</Link>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
