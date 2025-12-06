import React from 'react'
import { MdOutlineArrowDropDownCircle } from "react-icons/md";

interface QuestionProps {
    title: string;
    answer: string;
}

export default function Question({title,answer}:QuestionProps) {
    const [isActive,setisActive] = React.useState(true)
  return (
    <div className='w-[500px] relative'>
        <div className='h-[70px] w-full flex items-center justify-between border-b-1 '>
                {title}
                <span className='mr-5' onClick={() => setisActive(!isActive)}><MdOutlineArrowDropDownCircle size={20} /></span>
        </div>
        {isActive && (
            <div className='w-full h-full p-5'>
                <p className='text-lg space-y-2 font-light mb-5'>{answer}</p>
            </div>
        )}
    </div>
  )
}
