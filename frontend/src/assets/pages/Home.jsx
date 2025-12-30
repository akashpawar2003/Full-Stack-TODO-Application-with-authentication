import React from 'react'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <Navbar/>
      <section className="w-full bg-gray-50 py-20 px-6 mt-20 md:px-16">
      <div className="max-w-6xl mx-auto text-center space-y-6">
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
          Welcome to <span className="text-red-600">ToDoApp</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          Discover trending blogs, read meaningful stories, explore new topics,
          and stay updated with fresh articles written by amazing creators.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition">
            <Link to= "/todo">Create a ToDo</Link>
          </button>
        </div>

        <div className="mt-12 bg-white shadow-md rounded-2xl p-6 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Why ToDoApp?</h3>
          <p className="text-gray-700">
            Our platform helps you share your ideas with the world.  
            Whether you're a writer, creator, student, or developer—  
            **BlogSphere gives you the space to express yourself.**
          </p>
        </div>

      </div>
      </section>
    </>
  )
}

export default Home
