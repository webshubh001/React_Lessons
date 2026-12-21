import React, { useState } from "react";
import Form from "./Components/Form";
import Notes from "./Components/Notes";

const App = () => {

  const [task, setTask] = useState([])

  const addNotes = (data) =>{
    setTask((prvNote) =>  [...prvNote, data])
  }

  const deleteNote = (index) => {
  setTask((prevNote) =>
    prevNote.filter((note, i) => i !== index)
  );
};


  return (
    <div>
      <h1 className="text-center text-2xl font-bold mt-10 text-[#263238]">
        Notes Application
      </h1>
    <div className="center flex flex-row justify-around p-10">
        <Form onAdd = {addNotes} />
        <Notes data = {task} deleteNote={deleteNote}/>
    </div>
      
    </div> 
  );
};

export default App;
