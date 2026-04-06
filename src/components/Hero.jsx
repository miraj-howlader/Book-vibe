import React from 'react'
import Hero1 from '../assets/h.png'
const Hero = () => {
  return (
    <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
  <div className="hero-content px-28  flex-col lg:flex-row-reverse items-center w-full justify-between">
    <img
    src={Hero1}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div className=' space-y-8'>
      <h1 className="text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
      
      <button className="btn bg-green-500 text-white">View the List</button>
    </div>
  </div>
</div>
  )
}

export default Hero