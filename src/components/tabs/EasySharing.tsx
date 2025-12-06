import React from 'react'
import tab3 from '../../assets/illustration-features-tab-3.svg'

export default function EasySharing() {
  return (
    <div className='w-full h-full rounded-2xl flex flex-row'>
        <div className='flex-1 relative'>
            <img src={tab3} alt="" className='absolute top-25 right-25 z-10' />
            <svg className='absolute bottom-1/10 left-0 z-1 w-[500px] h-[300px] rounded-r-full'>
          <rect width="500" height="400"  fill="#5368DF" />
        </svg>
        </div>
        <div className='flex-1 flex items-center justify-start'>
            <div className='flex-1 pr-20 rounded-2xl flex flex-col'>
          <div className=' flex-1 rounded-2xl m-1 flex items-end justify-center pl-15'>
            <h1 className='m-7 ml-10 text-3xl font-bold'>Share your bookmarks</h1>
          </div>
          <div className=' flex-1 rounded-2xl m-1 grid grid-cols-3 gap-1'>
            <div className=""></div>
            <div className="col-span-2 pr-10">
              <p className='text-lg space-y-2 mr-15 font-light mb-5'>Easily sharing your bookmarks helps 
                you connect with others that share the same bookmarks as you keep track of your favourite sites.</p>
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
