import React, { Component, useEffect, useState } from 'react';
import { Navigate, useLoaderData, useNavigate, useParams } from 'react-router';
import { addToStoredDB } from '../../utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { PiDownloadSimpleBold } from "react-icons/pi";
import { CiStar } from "react-icons/ci";
import { AiOutlineLike } from "react-icons/ai";
import { getStoredBook } from "../../utility/addToDB.js";

const MySwal = withReactContent(Swal)

import { ToastContainer, toast } from 'react-toastify';
import RatingsChart from '../../components/RatingsChart/RatingsChart';
import InstallNow from '../../components/InstallNow/InstallNow.jsx';

const BookDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();
    const bookId = parseInt(id);

    if (!Array.isArray(data)) {
        return <Navigate to="/appNotFound" replace />;
    }

    const singleBook = data.find(book => book.bookId === bookId);
    if (!singleBook) return <Navigate to="/appNotFound" replace />;

    if (!singleBook) return null;
    const { appName, image, companyName, downloads, reviews, ratingAvg, ratings, description, size } = singleBook;

    const [isInstalled, setIsInstalled] = useState(false);
    
      useEffect(() => {
          const installedList = getStoredBook();
          setIsInstalled(installedList.includes(id));
      }, [id]);
    
      const handleClick = () => {
        toast("App Installed Successfully!");
        addToStoredDB(id);
        setIsInstalled(true); 
      };

    return (
        <div className='max-w-6xl mx-auto pb-20'>
            <div className='my-20 flex gap-10'>
                <img className='h-96 w-96' src={image} alt="" />
                <div className='flex flex-col w-full'>
                    <h5 className='text-3xl font-bold mb-2'>{appName}</h5>
                    <p className=''>Developed by <span className='text-[#632EE3] font-semibold'>{companyName}</span></p>
                    <div class="h-px bg-gray-400 mt-4 w-full"></div>
                    <div className='my-8 flex gap-6'>
                        <div className='w-[150px]'>
                            <PiDownloadSimpleBold size={40} />
                            <div className='text-base my-2'>Downloads</div>
                            <div className='text-4xl font-extrabold'>{downloads}M</div>
                        </div>
                        <div className='w-[150px]'>
                            <CiStar size={40} />
                            <div className='text-base my-2'>Average Ratings</div>
                            <div className='text-4xl font-extrabold'>{ratingAvg}</div>
                        </div>
                        <div className='w-[150px]'>
                            <AiOutlineLike size={40} />
                            <div className='text-base my-2'>Total Reviews</div>
                            <div className='text-4xl font-extrabold'>{reviews}</div>
                        </div>
                    </div>
                    <div>
                        <button
                            onClick={!isInstalled ? handleClick : undefined}
                            disabled={isInstalled}
                            className={`btn m-2 text-white text-[20px] py-[14px] px-[20px] 
                            ${isInstalled ? "bg-gray-400 cursor-not-allowed" : "bg-green-400"}`}
                        >
                            {isInstalled ? "Installed" : `Install Now (${size} MB)`}
                        </button>
                    </div>
                </div>
            </div>

            <div class="h-px bg-gray-400 my-10 w-full"></div>

            <ToastContainer />
            <RatingsChart ratings={ratings}></RatingsChart>

            <div class="h-px bg-gray-400 my-10 w-full"></div>

            <h3 className='text-2xl font-semibold mt-10 mb-6'>Description</h3>
            <p className='text-[#627382] text-[20px]'>{description}</p>
        </div>
    );
};

export default BookDetails;