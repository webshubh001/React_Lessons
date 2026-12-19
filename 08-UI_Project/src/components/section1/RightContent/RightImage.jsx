import React from 'react'

const RightImage = (props) => {
  return (
    <img
        className="h-full w-full object-cover"
        src={props.data.image}
        alt=""
      />
  )
}

export default RightImage