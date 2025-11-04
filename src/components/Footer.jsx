import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/* Left Section */}
        <div>
         <img className='mb-5 w-40' src={assets.logo}alt="" />
         <p className='w-full md:w-1/2 text-gray-700 leading-6 '>CareConnect is your trusted healthcare companion, designed to make finding and booking appointments with qualified doctors simple, fast, and reliable.</p>
        </div>
        {/* center Section */}
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-700'>
                <li>Home</li>
                <li>About US</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
            </ul>

        </div>
    {/* Right Section */}
    <div>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH </p>
        <ul className='flex flex-col gap-2 text-gray-700'>
            <li>+977-9843266798</li>
            <li>careconnect@gmail.com</li>
        </ul>

    </div>
      </div>
      <div>
        {/* Copyright */}
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025@ CareConnect-All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
