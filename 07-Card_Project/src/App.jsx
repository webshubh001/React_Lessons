import React from 'react'
import Card from './Components/Card'

const App = () => {


const profiles = [
  {
    id: 1,
    name: "Sheron Verma",
    jobTitle: "UI/UX Designer",
    description: "Creating beautiful and user-friendly digital experiences.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    followers: 356,
    posts: 23
  },
  {
    id: 2,
    name: "Sophia Bennett",
    jobTitle: "Product Designer",
    description: "Passionate about simplicity, creativity and usability.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    followers: 1250,
    posts: 48
  },
  {
    id: 3,
    name: "Daniel Carter",
    jobTitle: "Frontend Developer",
    description: "Building modern web applications with React and JavaScript.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    followers: 890,
    posts: 36
  },
  {
    id: 4,
    name: "Olivia Wilson",
    jobTitle: "Graphic Designer",
    description: "Turning creative ideas into meaningful visual stories.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    followers: 2340,
    posts: 67
  },
  {
    id: 5,
    name: "Ethan Miller",
    jobTitle: "Software Engineer",
    description: "Solving problems through clean and efficient code.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    followers: 760,
    posts: 29
  },
  {
    id: 6,
    name: "Isabella Moore",
    jobTitle: "Content Creator",
    description: "Sharing inspiration, lifestyle and everyday creativity.",
    image: "https://randomuser.me/api/portraits/women/25.jpg",
    followers: 5420,
    posts: 112
  },
  {
    id: 7,
    name: "Noah Anderson",
    jobTitle: "Photographer",
    description: "Capturing beautiful moments through my camera lens.",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    followers: 1890,
    posts: 54
  },
  {
    id: 8,
    name: "Emma Taylor",
    jobTitle: "Digital Marketer",
    description: "Helping brands grow with smart digital strategies.",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    followers: 3120,
    posts: 85
  },
  {
    id: 9,
    name: "Liam Thompson",
    jobTitle: "Full Stack Developer",
    description: "Building scalable applications for the modern web.",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    followers: 980,
    posts: 41
  },
  {
    id: 10,
    name: "Ava Martinez",
    jobTitle: "Fashion Designer",
    description: "Exploring modern fashion through art and imagination.",
    image: "https://randomuser.me/api/portraits/women/49.jpg",
    followers: 6780,
    posts: 143
  }
];

  return (
    <div className="Parent">
        {profiles.map((profile) => (
          <Card key={profile.id} profile={profile} />
        ))}
    </div>
    
  )
}

export default App