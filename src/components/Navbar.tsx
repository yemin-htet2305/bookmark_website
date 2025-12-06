import React from 'react'
import bookmark from "../assets/logo-bookmark.svg"

export default function Navbar() {
  return (
    <>
    <div className='w-full h-[100px] bg-gray-200 flex  sticky top-0 z-50 mb-15'>
        <div className='flex-1 rounded-2xl m-2 flex items-center justify-start p-5'>
            <img src={bookmark} alt="" className='m-5 w-70 ' />
        </div>
        <div className='flex-1 rounded-2xl m-2 flex items-center justify-start p-5'>
          <div className='flex-1 m-2 text-sm text-center'>
            FEATURES
          </div>
          <div className='flex-1 m-2 text-sm text-center'>
            PRICING
          </div>
          <div className='flex-1 m-2 text-sm text-center'>
            CONTACT
          </div>
          <div className='flex-1 m-2 items-center'>
            <button className='text-sm bg-orange-600 p-3 rounded-xl text-white pl-5 pr-5'>LOGIN</button>
          </div>
        </div>
    </div>
    </>
  )
}

