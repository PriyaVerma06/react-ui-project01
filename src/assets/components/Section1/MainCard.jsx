import React from 'react'
import Navbar from './Navbar'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
import MainCardBottom from './MainCardBottom'

const MainCard = () => {
  return (
    <div>
      <Navbar/>
      <div className='flex justify-between'>
        <LeftContent/>
        <RightContent/>
      </div>
      <MainCardBottom/>
    </div>
  )
}

export default MainCard