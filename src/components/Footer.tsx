import React from 'react'
import FooterNav from './FooterNav'

export default function Footer() {
    const [text,setText] = React.useState('')
    const greet = (name: string) => {
        console.log(`Hello ${name}`);
    }
  return (
    <div className="flex flex-col">
        <div className="w-full h-[400px] bg-[#5368DF] flex flex-col items-center justify-center">
            <p className="font-light tracking-widest m-2 text-white"> 35,000+ already joined</p>
            <h1 className='font-bold text-3xl tracking-wide m-2 text-white text-center max-w-md'>Stay up-to-date with what we're doing</h1>
            <div className="h-auto w-full flex flex-row items-center justify-center m-5">
                <form action="">
                    <input
                    onChange={(event)=>setText(event.target.value)}
                     className='m-2 h-[50px] w-[300px] rounded-lg p-5 bg-white' type='email' placeholder='Enter your email address' required/>
                    <input onClick={()=>greet(text)} type='submit' value="Contact Us" className='m-2 text-white  p-2 rounded-lg bg-[#F54900] hover:bg-amber-700'/>
                </form>
            </div>
        </div>
        <FooterNav />
    </div>
  )
}
