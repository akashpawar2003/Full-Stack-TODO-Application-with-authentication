import React from 'react';
import Navbar from '../components/Navbar';
import { CheckCircleIcon, CodeBracketIcon, BoltIcon } from '@heroicons/react/24/solid';

const About = () => {
  return (
    <>
      <Navbar/>
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-lg mt-20">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-indigo-700 mb-2">
            About the <span className="italic">ProTask</span> To-Do App
          </h1>
          <p className="text-xl text-gray-500">
            Your simple, efficient way to manage daily tasks.
          </p>
        </header>

        <hr className="my-8 border-t-2 border-indigo-100" />

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-indigo-600 flex items-center mb-4">
            <CheckCircleIcon className="w-6 h-6 mr-2 text-green-500" /> Our Mission
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The goal of **ProTask** is to provide a minimalist and distraction-free
            platform for users to capture, organize, and complete their to-do lists.
            We believe that managing tasks should be quick and intuitive, allowing you
            to focus on what truly matters: **getting things done**.
          </p>
        </section>

        {/* --- Section Separator --- */}
        <hr className="my-8 border-t-2 border-indigo-100" />

        <section>
          <h2 className="text-2xl font-semibold text-indigo-600 flex items-center mb-4">
            <CodeBracketIcon className="w-6 h-6 mr-2 text-blue-500" /> Technologies Used
          </h2>
          <p className="text-gray-700 mb-4">
            This application is a modern web project built with a powerful and
            flexible stack.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-indigo-50 transition duration-300">
              <BoltIcon className="w-8 h-8 text-sky-500 mx-auto mb-2" />
              <h3 className="font-bold text-lg">React</h3>
              <p className="text-sm text-gray-600">
                For a fast, component-based user interface.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-indigo-50 transition duration-300">
              <BoltIcon className="w-8 h-8 text-teal-500 mx-auto mb-2" />
              <h3 className="font-bold text-lg">Tailwind CSS</h3>
              <p className="text-sm text-gray-600">
                For utility-first, rapid styling and design.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-indigo-50 transition duration-300">
              <BoltIcon className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <h3 className="font-bold text-lg">Local Storage</h3>
              <p className="text-sm text-gray-600">
                To persist your tasks even after closing the browser.
              </p>
            </div>
          </div>
        </section>

        {/* --- Section Separator --- */}
        <hr className="my-8 border-t-2 border-indigo-100" />

        <footer className="text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} ProTask App. All rights reserved.</p>
          <p className="mt-1">Built with ❤️ and Code.</p>
        </footer>
      </div>
    </>
  );
};

export default About;