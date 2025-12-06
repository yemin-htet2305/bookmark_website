import React from 'react'
import tab1 from '../../assets/illustration-features-tab-1.svg'

export default function SimpleBookMarking() {
  return (
    <div className='w-full h-full rounded-2xl flex flex-row'>
        <div className='flex-1 relative'>
            <img src={tab1} alt="" className='absolute top-25 right-15 z-10' />
            <svg className='absolute bottom-1/10 left-0 z-1 w-[500px] h-[300px] rounded-r-full'>
          <rect width="500" height="400"  fill="#5368DF" />
        </svg>
        </div>
        <div className='flex-1 flex items-center justify-start'>
            <div className='flex-1 pr-20 rounded-2xl flex flex-col'>
          <div className=' flex-1 rounded-2xl m-1 flex items-end justify-center pl-15'>
            <h1 className='m-7 ml-10 text-3xl font-bold'>Bookmark in one click</h1>
          </div>
          <div className=' flex-1 rounded-2xl m-1 grid grid-cols-3 gap-1'>
            <div className=""></div>
            <div className="col-span-2 pr-10">
              <p className='text-lg space-y-2 mr-15 font-light mb-5'>
            Organize your bookmarks however you like. Our simple drag-and-drop interface 
            gives you complete control over how you manage your favourite sites.</p>
                <div className='flex justify-start items-center'>
                  <button className='text-white bg-[#5368DF] p-3 rounded-xl m-3'>More Info</button>
                  
                </div>
            </div>
          </div>
          <div className='flex-1 rounded-2xl m-1'>
          </div>
      </div>
        </div>
    </div>
  )
}
