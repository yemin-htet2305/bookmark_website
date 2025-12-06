import React from 'react'

interface CardProps {
    imageSrc: string;
    label: string;
}

export default function Card({imageSrc,label}:CardProps) {
  return (
    
        <div className='w-[270px] h-[350px]  shadow-lg rounded-lg flex flex-col'>
            <div className='flex-3 border-dashed border-b-1 flex flex-col items-center justify-center'>
                <img src={imageSrc} alt="" className='m-1' />
                <h1 className='text-xl font-semibold m-2'>Added to {label}</h1>
                <p className='text-sm font-light'>Minimum version 62</p>
            </div>
            <div className='flex-1 rounded-2xl flex items-center justify-center'>
                <button className='bg-[#5368DF] text-sm text-white p-3 rounded-lg pr-6 pl-6'>
                    Add & Install Extension
                </button>
            </div>
        </div>
  )
}
