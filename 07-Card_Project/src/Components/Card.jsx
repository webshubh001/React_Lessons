import React from 'react'
import { BadgeCheck } from 'lucide-react'
import { Users } from 'lucide-react'
import { StickyNotes } from 'lucide-react'
import { Plus } from 'lucide-react'

const Card = ({profile}) => {
  return (
    <div className="Card">
        <img src={profile.image} alt={profile.name} />
        <div className="content">
            <h4>{profile.name} <span className="badge"><BadgeCheck size={15} /></span></h4>
            <p>{profile.description}</p>
        </div>
        <div className="bottom">
            <h6><span><Users size={12} /></span> {profile.followers}</h6>
            <h6><span><StickyNotes size={12} /></span> {profile.posts}</h6>
            <button className='follow'>Follow <span><Plus size={12} /></span> </button>
        </div>
    </div>
  )
}

export default Card