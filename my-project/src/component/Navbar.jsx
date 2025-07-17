import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { MdEmail } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
export default function Navbar() {
  return (
    <>
    <div className='px-[5%]'>
    <div className='bg-[#81C408] flex justify-between py-[18px] text-white text-[16px] rounded-[230px_100px] px-[40px]'>
        <div className='flex items-center'>
            <CiLocationOn />
            <a href="">123,street,New York</a>
            <MdEmail/>
            <a href="mailto:Email@gmail.com">EMAIL US</a>
        </div>
        <div className='flex gap-4'>
            <a href="" className='hover:text-yellow-600'>Privacy Policy</a>
            <a href=""  className='hover:text-yellow-600'>Term to use</a>
            <a href=""  className='hover:text-yellow-600'>Sales and return</a>
        </div>
    </div>

    <div className='py-[20px] flex justify-between items-center sticky top-0 bg-white '>
       <div>
        <h1 className='text-[2.5em] font-bold text-[#81C408]'>Fruitables</h1>
       </div>
       <div className='flex gap-4'>
        <a href="">Home</a>
        <a href="">Shop</a>
        <a href="">Shop details</a>
        <a href="">Pages</a>
        <a href="">Contact</a>
       </div>

       <div className='flex gap-4 '>
<FaSearch size={20} className='text-[#81C408] border-2 border-yellow-600 rounded-[50px] p-[18px] '/>
<FaShoppingBag size={35} className='text-[#81C408] ' />
<FaUserAlt size={35} className='text-[#81C408] '/>
        </div> 
    </div>
    </div>
    </>
  )
}
