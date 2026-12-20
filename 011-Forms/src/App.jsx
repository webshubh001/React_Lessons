import React from 'react'

const App = () => {

  const submitForm = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  }

  return (
    <div className="flex justify-center items-center min-h-screen">

      <form className="flex flex-col gap-5 p-10 w-96 bg-gray-100 rounded-2xl shadow-lg" onSubmit={(e)=>{ submitForm(e) }}>

        <h1 className="text-2xl font-bold text-center">
          Registration Form
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
        >
          Submit
        </button>

      </form>

    </div>
  )
}


export default App