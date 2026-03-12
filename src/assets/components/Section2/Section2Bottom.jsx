import React from 'react'
import Card from './Card'

const Section2Bottom = () => {

  const Images = [
    "https://i.pinimg.com/1200x/6d/8d/d7/6d8dd71d45c34e999a6f23190b9094d0.jpg",
    "https://i.pinimg.com/736x/ec/fe/9c/ecfe9c1a2a5e0e3d7f45c73b65c1911b.jpg",
    "https://i.pinimg.com/736x/bb/3a/e6/bb3ae641874548c9e8656996c4482919.jpg",
    "https://i.pinimg.com/736x/c9/44/ff/c944ff1a50b5319370192320e6fb7e21.jpg"
  ];

  return (

    

    <div className='pl-35 pt-15 flex flex-nowrap gap-10 '>
       {Images.map(function(elem){
         return <Card img={elem}/>
     })}
     
      

    </div>
  )
}

export default Section2Bottom