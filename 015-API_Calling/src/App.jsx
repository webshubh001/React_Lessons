import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [data, setData] = useState([])

  // This is regular function call using async and awaits
  async function getData(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    console.log(response);
    
  }

  //This is arrow function call using async and awaits..
  const getResponse = async() =>{
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    
    const data = await response.json()
    console.log(data);
  }

  //This is API function calling using AXIOS api calling
  const getAxios = async () =>{
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1')

    setData(response.data)
    
  }


  return (
    <div>
      <h1>API Calling example</h1>
      <h1>User ID : {data.id}</h1>
      <p>Description : {data.title}</p>
      <button onClick={getAxios} >Get Data</button>
    </div>
  )
}

export default App