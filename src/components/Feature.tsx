import React, { type JSX } from 'react'
import SimpleBookMarking from './tabs/SimpleBookMarking'
import SpeedySearching from './tabs/SpeedySearching'
import EasySharing from './tabs/EasySharing'

export default function Feature() {
  const [activeTab,setactiveTab] = React.useState("1")
  const tabs = [
    {id:"1",name:"Simple Bookmarking"},
    {id:"2",name:"Speedy Searching"},
    {id:"3",name:"Easy Sharing"}
  ]
  const tabContent: Record<string, JSX.Element> = {
    1:(<SimpleBookMarking />),
    2:(<SpeedySearching />),
    3:(<EasySharing />)
  }
  return (
    <div className='h-[1000px] rounded-2xl m-3 grid grid-rows-3 gap-1'>
        <div className='rounded-2xl flex flex-col items-center justify-center'>
            <h1 className='text-3xl font-bold m-5'>Features</h1>
            <p className='text-lg space-y-2 font-light w-[500px]'>Our aim is to make it quick and easy for you to access your 
                favourite websites. Your bookmarks sync between your devices 
                so you can access them on the go.</p>
        </div>
        <div className='rounded-2xl row-span-2 flex flex-col items-center justify-start'>
          <div className='w-[500px]  grid grid-cols-3 m-5'>
            {tabs.map((tab) => (
              <button key={tab.id}
               className={`mb-5 pb-2 
                ${activeTab  === tab.id ? "border-b-3 border-amber-700 font-bold" 
                  : "border-b-2 border-gray-500"}`}
               onClick={()=>setactiveTab(tab.id)}
               >{tab.name}</button>
            ))}
          </div>
          <div className='w-full h-full rounded-2xl'>
            {tabContent[activeTab]}
          </div>
        </div>
    </div>
  )
}
