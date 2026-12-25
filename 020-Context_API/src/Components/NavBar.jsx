import React, { useContext } from 'react'
import Nav from './Nav'
import { ThemeDataContext } from '../Context/ThemeContext'

const NavBar = (props) => {

    const data = useContext(ThemeDataContext)

  return (
    <div className='Nav' >
        <h1>{data}</h1>
        <Nav theme = {props.theme} />
    </div>
  )
}

export default NavBar