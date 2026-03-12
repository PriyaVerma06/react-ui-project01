import React from 'react'
import { MoveRight } from 'lucide-react'

const RightContent = () => {
  return (
    <div className='pt-25  flex flex-col gap-10  w-1/2 h-1/2 pl-50'>
        <p className='text-white font-medium text-lg'>I'm a product desugner focused on<br/> building clean, intuitive interfaces <br/>that solve real-world problems.</p>
        <div className='flex gap-5'>
            <p className='text-gray-400 text-sm'>Let's Build Something <br/>Meaningful Together</p>
            <button className='flex gap-2 rounded-full bg-sky-100 px-3 py-1'>
                <p className='text-black font-semibold text-medium'>Get in touch</p>
                <MoveRight className='p-2 bg-gray-400 text-white rounded-full h-8 w-8' />
            </button>
           
        </div>
    </div>
  )
}

export default RightContent