import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className="parent">
      <Card user={{name: 'Shubham', age: 25}} />
      <Card user={{name: 'Akshay', age: 24}} />
    </div>
      
  )
}

export default App