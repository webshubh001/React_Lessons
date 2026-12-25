import React, { useState } from 'react'
import NavBar from './Components/NavBar'

const App = () => {

const [theme, setTheme] = useState('light')

  return (
    <div>
      <NavBar theme = {theme} />
    </div>
  )
}

export default App