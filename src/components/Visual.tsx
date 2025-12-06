import React from 'react'
import hero from '../assets/illustration-hero.svg'

export default function 
() {
  return (
    <div className='h-[600px]  m-3 rounded-2xl flex flex-row ml-5 mt-15'>
      <div className='flex-1 m-5 rounded-2xl flex flex-col'>
          <div className=' flex-1 rounded-2xl m-1 flex items-end justify-center'>
            <h1 className='m-7 ml-10 text-3xl font-bold'>A Simple Bookmark<br></br> Manager</h1>
          </div>
          <div className=' flex-1 rounded-2xl m-1 grid grid-cols-3 gap-1'>
            <div className=""></div>
            <div className="col-span-2">
              <p className='text-lg space-y-2 mr-15 font-light mb-5'>A clean and simple interface to organize your favourite websites. Open a new browser 
                tab and see your sites load instantly. Try it for free.</p>
                <div className='flex justify-start items-center'>
                  <button className='text-white bg-[#5368DF] p-3 rounded-xl m-3'>Get it on Chrome</button>
                  <button className='text-black bg-gray-100 p-3 rounded-xl m-3 shadow-xl '>Get it on Firefox</button>
                </div>
            </div>
          </div>
          <div className='flex-1 rounded-2xl m-1'>
          </div>
      </div>
      <div className='flex-1 m-5 mr-0 rounded-2xl relative '>
        <img src={hero} alt="" className='absolute top-0 left-10 z-2' />
        <svg className='absolute bottom-1/7 right-0 z-1 w-[500px] h-[300px] rounded-l-full'>
          <rect width="500" height="400"  fill="#5368DF" />
        </svg>
      </div>
    </div>
  )
}
