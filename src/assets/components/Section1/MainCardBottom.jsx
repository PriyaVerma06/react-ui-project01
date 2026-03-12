import React from 'react'

const MainCardBottom = () => {
    return (
        <div className='flex justify-around mt-18 px-10'>
            <div>
                <div className='flex flex-row gap-2'>
                    {/* <p>#</p> */}
                    <p className='text-white font-semibold text-lg'>01</p>
                </div>
                <p className='text-white font-normal text-lg'>Brand Strategy</p>
            </div>
            <div>
                <div className='flex flex-row gap-2'>
                    {/* <p>#</p> */}
                    <p className='text-white font-semibold text-lg'>02</p>
                </div>
                <p className='text-white font-normal text-lg'>Brand Identity Design</p>
            </div>
            <div>
                <div className='flex flex-row gap-2'>
                    {/* <p>#</p> */}
                    <p className='text-white font-semibold text-lg'>03</p>
                </div>
                <p className='text-white font-normal text-lg'>Packaging Design</p>
            </div>
            <div>
                <div className='flex flex-row gap-2'>
                    {/* <p>#</p> */}
                    <p className='text-white font-semibold text-lg'>04</p>
                </div>
                <p className='text-white font-normal text-lg'>Creative Direction</p>
            </div>
        </div>
    )
}

export default MainCardBottom