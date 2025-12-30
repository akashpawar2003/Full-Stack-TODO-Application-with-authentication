import React from 'react'
import { useState } from 'react'
import { Link,useNavigate, useParams } from 'react-router-dom'
import Update from './Update'

const TodoCard = ({Tasks,deleteTask}) => {
  const navigate = useNavigate()


  return (
    <>
      <div>
        <div className="flex flex-wrap justify-center gap-8 mb-50">
        {Tasks &&
          Tasks.map((Task,index)=>(
            <div key={index} className="w-full max-w-sm p-4  bg-white border border-red-600 rounded-lg shadow-sm">       
              <div className="text-gray-800">
                <h1 className="font-semibold">Title:{Task.title}</h1>
                <h1 className="font-semibold ">Body:{Task.body}</h1>
                <button onClick={()=>{navigate(`/update/${Task._id}`)}} className=" cursor-pointer mt-1 bg-red-600 text-white py-1 px-3 rounded hover:bg-red-700 transition-colors">
                Update
                </button>
                <button onClick={()=>{deleteTask(Task._id)}} className=" ml-2 cursor-pointer mt-1 bg-red-600 text-white py-1 px-3 rounded hover:bg-red-700 transition-colors">
                Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      
    </>
  )
}

export default TodoCard
