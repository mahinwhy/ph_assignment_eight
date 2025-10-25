import React from 'react';
import pageNotFound from '../../assets/page_not_found.png'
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
        <Navbar />
        <div className='py-20'>
            <div className='w-fit mx-auto text-center'>
                <img className='mb-4' src={pageNotFound} alt="" />
                <h1 className='font-semibold text-5xl mb-2'>Oops, page not found!</h1>
                <p className='text-xl text-[#627382] mb-4'>The page you are looking for is not available.</p>
                {home}
            </div>
        </div>
        <Footer />
    </>
    );
};

export default ErrorPage;