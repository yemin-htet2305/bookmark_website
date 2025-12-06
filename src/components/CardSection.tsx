import React from 'react'
import Card from './Card'
import chrome from '../assets/logo-chrome.svg'
import firefox from '../assets/logo-firefox.svg'
import opera from '../assets/logo-opera.svg'

export default function CardSection() {
  return (
    <>
    <div className='h-[200px] flex flex-col items-center justify-center'>
      <h1 className='font-bold text-3xl m-5'>Download the extension</h1>
      <p className='text-lg font-light text-center max-w-lg'>
           We've got more browsers in the pipeline. 
           Please do let us know if you've got a favourite you'd like us to prioritize.</p>
    </div>
    <div className='h-[480px] m-2 rounded-2xl relative p-5'>
        <div className='absolute left-[410px]'>
            <Card imageSrc={chrome} label={'Chrome'}/>
        </div>
        
        <div className='absolute right-5/12 top-[55px]'>
            <Card imageSrc={firefox} label={'Firefox'}/>
        </div>
        <div className='absolute right-[400px] top-[110px]'>
            <Card imageSrc={opera} label={'Opera'}/>
        </div>
    </div>
    </>
  )
}
