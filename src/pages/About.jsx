import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full h-100 md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Welcome to CareConnect, where your health and well-being come first. We make it easy for you to find trusted doctors, book appointments, and get the care you deserve — all in one convenient place.</p>
          <p>At CareConnect, we believe that good health should be within everyone’s reach. Whether you’re looking for a specialist, scheduling a quick check-up, or just seeking advice, we’re here to make the process smooth and stress-free. With just a few clicks, you can explore top doctors, view their profiles, and choose the right one for your needs.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>To empower people to take charge of their health by connecting them easily with the care, support, and information they need.</p>
        </div>
      </div>
      <div className='text-xl my-5'>
        <p>WHY TO <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>
        <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:my-16 flex flex-col gap-5 text-[15px] hover:bg-[#5f6FFF] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY:</b>
          <p>CareConnect makes healthcare faster and easier, helping you find doctors and manage appointments without wasting time.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:my-16 flex flex-col gap-5 text-[15px] hover:bg-[#5f6FFF] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONVINENCE:</b>
          <p>See doctors, book appointments, and access your health information anytime, anywhere, all in one place.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:my-16 flex flex-col gap-5 text-[15px] hover:bg-[#5f6FFF] hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALIZATION:</b>
          <p>CareConnect gives advice, reminders, and services tailored to your health needs and preferences, so your care feels just right for you.</p>
        </div>
      </div>
    </div>
  )
}

export default About
