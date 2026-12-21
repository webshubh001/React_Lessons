import React, { useState } from 'react'

const Form = ({onAdd}) => {

    
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')

   const HandleSubmit = (e) =>{
        e.preventDefault()

        onAdd({title, desc})

        console.log(title);
        console.log(desc);
        setDesc('')
        setTitle('')
   }


  return (
    <form onSubmit={HandleSubmit} className="flex flex-col h-[50vh] gap-4 w-[400px] mx-auto mt-10 bg-[#cfd8dc] p-6 rounded-md shadow-md">
        <h1 className="text-center text-xl font-bold py-2 px-4 border-b-2 border-[#78909c]">
          New Task
        </h1>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          placeholder="Title"
          required
          className="border-2 border-[#546e7a] rounded-md p-2"
          value={title}
          onChange={(e)=>{ setTitle(e.target.value)}}
        />
        <label htmlFor="description">Description</label>
        <textarea
          placeholder="Description"
          className="detail border-2 border-[#546e7a] rounded-md p-2 overflow-y-auto"
          value={desc}
          onChange={(e)=>{ setDesc(e.target.value)}}
        />
        <button
          type="submit"
          className="bg-[#37474f] text-white py-2 px-4 rounded-md"
        >
          Add Task
        </button>
      </form>
  )
}

export default Form