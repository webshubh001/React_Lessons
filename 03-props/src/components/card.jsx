import React from 'react'

const card = (props) => {
  return (
    <div className='card'>
        <h1>Name : {props.user.name}</h1>
        <h2>Age : {props.user.age}</h2>
        <p>lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button className="btn">Click Me</button>
    </div>
  )
}

export default card