import React from 'react'
import { useState } from 'react'

const App = () => {

  const [name, setName] = useState('Aman')
  const [num, setNum] = useState(10)
  const [Arr, setArr] = useState({user:"Aman", age: 20})

  const ChangeArr = () => {
    setArr({user:"Shubham", age: 25})
  }


  // Function to update the object values

  const clickMe = () => {
    const newName = {...Arr}
    newName.user = 'Alice'
    newName.age = 30
    setArr(newName)
  }

  const ChangeValues = () => {
    setName('Shubham')
    setNum(100)
  }

  const Increase = () => {
    setNum(num + 1)
  }

  const Decrease = () => {
    setNum(num - 1)
  }

  return (   
  <div>
      <h1>Name of person: {name}</h1>
      <h1>Value of number: {num}</h1>
      <h1>Name of person from object: {Arr.user}</h1>
      <h1>Age of person from object: {Arr.age}</h1>
      <p>This is a simple React component.</p>
      <button onClick={clickMe}>Change Object Values</button>
      <button onClick={ChangeValues}>Click Me</button>
      <button onClick={Increase}>Increase Value</button>
      <button onClick={Decrease}>Decrease Value</button>
    </div>
  )
}

export default App