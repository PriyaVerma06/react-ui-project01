import React from 'react'
import { CircleIcon, HourglassIcon, CircleHalfIcon, AngleIcon } from "@phosphor-icons/react";

const Section1Footer = () => {
    return (
        <div className='text-white flex gap-25 px-12 mt-18'>
            <div className='text-sm font-medium'>
                <p>Trusted by the Brands I've <br /> Helped Shape</p>
            </div>
            <div className='flex justify-around flex-1 text-2xl font-bold'>
                <div className='flex gap-1'>
                    <CircleIcon size={32} weight="bold" />
                    <p>Supa Blox</p>
                </div>
                <div className='flex gap-1'>
                    <HourglassIcon size={32} weight="bold" />
                    <p>Hype Blox</p>
                </div>
                <div className='flex gap-1'>
                    <CircleHalfIcon size={32} weight="bold" />
                    <p>Frame Blox</p>
                </div>
                <div className='flex gap-1'>
                    <AngleIcon size={32} weight="bold" />
                    <p>Ultra Blox</p>
                </div>

            </div>
        </div>
    )
}

export default Section1Footer