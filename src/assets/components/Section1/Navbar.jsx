import { MoveRight } from 'lucide-react'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-10 py-5 '>
        <h2 className='text-2xl font-semibold text-white'>Folioblox</h2>
        <div className='flex gap-10 text-white'>
            <h2 className='text-lg font-semibold'>Home</h2>
            <h2 className='text-lg font-semibold'>Services</h2>
            <h2 className='text-lg font-semibold'>Projects</h2>
            <button className='flex justify-between gap-2 rounded-full bg-sky-100 px-3 py-1'>
                <p className='text-black font-semibold text-medium'>Get in touch</p>
                <MoveRight className='p-2 bg-gray-400 text-white rounded-full h-8 w-8' />
            </button>
           
        </div>
    </div>
  )
}

export default Navbar