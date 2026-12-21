import React from 'react'
import NoteCard from './NoteCard'

const Notes = ({ data, deleteNote }) => {
  return (
    <div className='notes w-2/4 h-[80vh] p-4 pt-8 flex flex-col gap-5 overflow-y-auto text-[#212121]'>

      {data.map((note, index) => {
        return <NoteCard key={index} data={note} index = {index + 1} deleteNote={deleteNote} />
      })}

    </div>
  )
}

export default Notes