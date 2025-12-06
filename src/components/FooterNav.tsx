import React from 'react'
import bookmark from "../assets/logo-bookmark.svg"
import facebook from "../assets/icon-facebook.svg"
import twitter from "../assets/icon-twitter.svg"

export default function FooterNav() {
  return (
    <>
    <div className='w-full h-[70px] bg-[#334489] flex sticky top-0 z-50 justify-between itesm-between'>
        <div className='flex-1 rounded-2xl m-2 flex items-center justify-start p-5'>
            <img src={bookmark} alt="" className='m-2 w-50' />
            <div className='flex-1 m-0 text-sm text-center text-white'>
            FEATURES
          </div>
          <div className='flex-1 m-0 text-sm text-center text-white'>
            PRICING
          </div>
          <div className='flex-1 m-0 text-sm text-center text-white'>
            CONTACT
          </div>
        </div>
        <div className='flex-1 rounded-2xl m-2 flex items-center justify-end p-5'>
            <img src={facebook} alt="" className='m-5 w-5 ' />
            <img src={twitter} alt="" className='m-5 w-5 ' />
        </div>
    </div>
    </>
  )
}
