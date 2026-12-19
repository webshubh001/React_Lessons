import { Section } from 'lucide'
import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'

const App = () => {

  
  const data = [
  {
    id: 1,
    image: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Explore beautiful landscapes and discover new places.",
    title:"Satisfied"
  },
  {
    id: 2,
    image: "https://plus.unsplash.com/premium_photo-1661777467209-d1fb895cd266?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Find peace in nature and enjoy every moment.",
    title:"Underserved"
  },
  {
    id: 3,
    image: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Adventure awaits beyond the mountains.",
    title:"Satisfied"
  },
  {
    id: 4,
    image: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Adventure awaits beyond the mountains.",
    title:"Satisfied"
  },
  {
    id: 5,
    image: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Adventure awaits beyond the mountains.",
    title:"Satisfied"
  }
];

  return (
    <div>
      <Section1 data={data} />
      <Section2 />
    </div>
  )
}

export default App