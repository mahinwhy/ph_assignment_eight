import React from 'react';
import appNotFound from '../../assets/app_not_found.png'
import { Link } from 'react-router';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';

const ErrorPage = () => {
    const home = <>
        <Link to='/' className='flex gap-1 justify-center items-center'>
            <a className="btn text-white bg-gradient-to-br from-[#632EE3] to-[#9F62F2] px-10 py-4">Go Back!</a>
        </Link>
    </>
    return (
        <>
        <div className='py-20'>
            <div className='w-fit mx-auto text-center flex flex-col items-center justify-center'>
                <img className='mb-4' src={appNotFound} alt="" />
                <h1 className='font-semibold text-5xl mb-2'>OPPS!! APP NOT FOUND</h1>
                <p className='text-xl text-[#627382] mb-4'>The App you are requesting is not found on our system.  please try another apps</p>
                {home}
            </div>
        </div>
    </>
    );
};

export default ErrorPage;