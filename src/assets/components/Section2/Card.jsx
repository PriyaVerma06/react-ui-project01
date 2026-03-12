import React from 'react'

const Card = (props) => {
    return (
        // <div className="h-[350px] w-[260px] bg-red-300 rounded-2xl bg-cover bg-center bg-[url('https://i.pinimg.com/1200x/6d/8d/d7/6d8dd71d45c34e999a6f23190b9094d0.jpg')]">

        // </div>

        <div className="h-[350px] w-[260px] rounded-2xl overflow-hidden bg-red-500">
            <img
                src={props.img}
                className="h-full w-full object-cover"
            />
        </div>
    )
}

export default Card