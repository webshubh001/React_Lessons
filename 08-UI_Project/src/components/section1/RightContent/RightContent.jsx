import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {

  return (
    <div className='h-[80vh] p-10 w-2/3 flex flex-row overflow-x-auto justify-start gap-10 rounded-4xl'>
    {props.data.map((data)=>(   
      <RightCard key={data.id} data={data} />
    ))}
    </div>
  )
}

export default RightContent