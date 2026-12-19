import React from 'react'
import LeftContent from './LeftContent/LeftContent'
import RightContent from './RightContent/RightContent'

const Center = (props) => {

  return (
    <div className='py-10 px-18 flex gap-10' >
        <LeftContent/>
        <RightContent data={props.data}/>
    </div>
  )
}

export default Center