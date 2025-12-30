import React, { useEffect } from 'react'
import {Routes,Route} from "react-router-dom"
import Navbar from './assets/components/Navbar'
import Home from './assets/pages/Home'
import { ToastContainer} from 'react-toastify';
import About from './assets/pages/About'
import Login from './assets/pages/Login'
import Register from './assets/pages/Register'
import Todo from './assets/pages/Todo'
import { useDispatch } from 'react-redux';
import { authActions } from './store/index.js';
import Update from './assets/pages/Update.jsx';

const App = () => {

  const dispatch = useDispatch();
  useEffect(() => {
    const id = sessionStorage.getItem("id");

    if (id) {
      dispatch(authActions.login());
    } else {
      console.log("id is not found");
    }
  }, []);

  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/todo' element={<Todo/>} />
        <Route path='/update/:id' element={<Update/>} />
      </Routes>
      <ToastContainer/>
    </div>
  )
}

export default App
