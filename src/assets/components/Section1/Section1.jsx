import React from 'react'
import Navbar from './Navbar'
import MainCard from './MainCard'
import Section1Footer from './Section1Footer'

const Section1 = () => {
  return (
    <div className='h-screen w-full bg-cover bg-center object-cover bg-[url("https://i.pinimg.com/1200x/cb/ca/d8/cbcad8cf10266855e648941683dffda1.jpg")]'>
        <MainCard/>
        <Section1Footer/>
    </div>
  )
}

export default Section1