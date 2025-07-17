import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

export default function Footer() {
    return (
        <>
            <div className='bg-[#45595B] pt-[3em]'>
                <div className='px-[10%]'>
                    <div className='flex justify-between align-middle items-center border-b-2 border-b-yellow-500 pb-[14px]'>
                        <div><h1 className='text-[2.5em] font-bold text-[#81C408]'>Fruitables</h1>
                            <p className='text-yellow-500 text-[18px]'>Fresh products</p>
                        </div>

                        <div>
                            <input type="email" name="" id="" />
                        </div>

                        <div className='flex gap-4'>
                            <FaTwitter size={30} className='text-yellow-500 border-2 border-yellow-500' />
                            <FaFacebook />
                            <FaYoutube />
                            <FaLinkedin />
                        </div>
                    </div>

                    <div className='grid grid-cols-4 pt-[20px] gap-4'>
                        <div>
                            <h1 className='text-white text-[1.5em]'>Why People Like us!</h1>
                            <p className='text-[#A2A89B] text-[17px] leading-[1.5em] pt-[10px]'>typesetting, remaining essentially unchanged. It was popularised in the 1960s with the like Aldus PageMaker including of Lorem Ipsum.</p>
                            <button className='text-[#81C408] px-8 py-2 rounded-[50px] border-2 border-yellow-500 mt-[30px]'>Read More</button>
                        </div>
                        <div>
                            <h1 className='text-white text-[1.5em]'>Shop Info</h1>
                            <ul className='flex flex-col gap-2 text-[#A2A89B] mt-2 text-[16px]'>
                                <li>About Us</li>
                                <li>Contact Us</li>
                                <li>Privacy Policy</li>
                                <li>Terms & Condition</li>
                                <li>Return Policy</li>
                                <li>Faq & Help</li>
                            </ul>
                        </div>
                        <div>
                            <h1 className='text-white text-[1.5em]'>Account</h1>
                            <ul className='flex flex-col gap-2 text-[#A2A89B] mt-2 text-[16px]'>
                                <li>My Account</li>
                                <li>Shop Details</li>
                                <li>Shopping Cart</li>
                                <li>Wishlist</li>
                                <li>Return Policy</li>
                                <li>Faq & Help</li>
                            </ul>
                        </div>

                        <div>
                            <h1 className='text-white text-[1.5em]'>Contact</h1>
                            <ul className='flex flex-col gap-2 text-[#A2A89B] mt-2 text-[16px]'>
                                <li>Address: 1429 Netus Rd, NY 48247</li>
                                <li>Email: Example@gmail.com</li>
                                <li>Phone: +0123 4567 8910</li>
                                <li>Payment Accepted</li>
                                <li><img src="https://themewagon.github.io/fruitables/img/payment.png" alt="" className='mt-[10px]' /></li>
                            </ul>
                        </div>
                    </div>

                    <div className='text-white flex justify-between mt-[50px]'>
                        <div>
                            <a href="" className='text-[#81C408] text-[20px]'>Your Site Name,<span className='text-white'>All right reserved.</span></a>
                        </div>
                        <div>
                            <p className='text-[20px]'>Designed By <a href="" className='text-[#81C408]'>HTML Codex</a> Distributed By <a href="" className='text-[#81C408]'>ThemeWagon</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
