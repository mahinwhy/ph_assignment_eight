import React from 'react';
import iPhoneImage from '../../assets/hero.png'
import { BiLogoPlayStore } from "react-icons/bi";
import { FaAppStoreIos } from "react-icons/fa";


const Banner = () => {
    return (
        <div className=''>
            <div className="hero bg-base-200 w-full">
                <div className="hero-content text-center pt-20 border-red-400 max-w-6xl mx-auto">
                    <div className="w-full">
                        <h1 className="text-5xl font-bold mb-4">We Build<br /><span className='bg-gradient-to-br from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
                        <p className="mb-10">
                            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.
                        </p>
                        <div className='flex gap-4 justify-center'>
                            <a className="btn btn-neutral btn-outline" href="https://play.google.com/store/apps?hl=en" target='_blank'><FaAppStoreIos /> Play Store</a>
                            <a className="btn btn-neutral btn-outline" href="https://www.apple.com/app-store/" target='_blank'><FaAppStoreIos /> Apple Store</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex justify-center bg-base-200 w-full'>
                <img
                    src={iPhoneImage}
                    className="rounded-lg"
                />
            </div>
            <div className='bg-gradient-to-br from-[#632EE3] to-[#9F62F2] border-none w-full border flex justify-center py-14'>
                <div className='flex flex-col justify-center gap-5'>
                    <div className='text-white text-5xl font-bold'>
                        Trusted by Millions, Built for You
                    </div>
                    <div className="stats">
                        <div className="stat place-items-center">
                            <div className="stat-title text-white text-base">Total Downloads</div>
                            <div className="stat-value text-white text-6xl font-extrabold">29.6M</div>
                            <div className="stat-desc text-white text-base">21% more than last month</div>
                        </div>
                        <div className="stat place-items-center">
                            <div className="stat-title text-white text-base">Total Reviews</div>
                            <div className="stat-value text-white text-6xl font-extrabold">906K</div>
                            <div className="stat-desc text-white text-base">46% more than last month</div>
                        </div>
                        <div className="stat place-items-center">
                            <div className="stat-title text-white text-base">Active Apps</div>
                            <div className="stat-value text-white text-6xl font-extrabold">132+</div>
                            <div className="stat-desc text-white text-base">31 more will Launch</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;