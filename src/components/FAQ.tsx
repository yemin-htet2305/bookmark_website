import React from 'react'
import Question from './Question'

export default function FAQ() {
  const questions =[{title: 'What is Bookmark?',answer:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis."}, 
{title:'How can I request a new browser?',answer:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis."},
{title:'Is there a mobile app?',answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis.'}, 
{title:'What about other Chromium browsers?',answer:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt justo eget ultricies fringilla. Phasellus blandit ipsum quis quam ornare mattis.'},]
  return (
    <>
    <div className='h-[200px] flex flex-col items-center justify-center'>
      <h1 className='font-bold text-3xl m-5'>Frequently Asked Questions</h1>
      
      <div className='h-full border-b-1'>
        <p className='text-lg font-light text-center max-w-lg  '>
          Here are some of our FAQs. If you have any other questions you'd like
          answered please feel free to email us.
        </p>
      </div>
    </div>
    <div className='h-full flex flex-col items-center justify-start mb-5'>
        {questions.map((question)=><Question title={question.title} answer={question.answer} />)}
    </div>
    <div className="flex justify-center items-center mt-5 mb-5">
        <button className='text-white bg-[#5368DF] p-3 rounded-xl m-3'>More Info</button>
    </div>
    
    </>
  )
}
