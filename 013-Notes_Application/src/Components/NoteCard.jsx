import React from 'react'
import { Trash } from 'lucide-react'

const NoteCard = ({ data, index, deleteNote }) => {
  return (
    <div className="notes-card bg-[#78909c] rounded-2xl px-8 py-2 shadow-sm">

      <h2 className='inline-block bg-[#37474f] w-8 h-8 text-center text-[#eceff1] p-1 rounded-full shadow-sm mr-4'>
        {index}
      </h2>

      <h4 className='inline-block border-b-2'>
        {data.title}
      </h4>

      <p className='mt-2'>{data.desc}</p>

      <div className="foot text-black w-full flex justify-between p-4 items-center">
        <h6 className='text-[#eceff1] text-xs'>
        Date: {new Date().toLocaleDateString('en-IN')}
      </h6>
       <button
          className="bg-[#37474f] text-white py-2 px-4 rounded-md hover:text-[#263238] transition"
          onClick={()=>{
            deleteNote(index - 1)
          }}
        >
          Delete Task
        </button>
      </div>
      

    </div>
  )
}

export default NoteCard