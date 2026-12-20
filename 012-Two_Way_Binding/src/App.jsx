import React, { useState } from 'react'

const App = () => {

  const [name, setName] = useState("");

  const handleInputChange = (e) => {
    setName(e.target.value);
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Name:", name);
    setName(""); // Clear the input field after submission
  }


  return (
    <div>
      <h1>Two-Way Binding Example</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter your name" value={name} onChange={handleInputChange} /><br/><br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App