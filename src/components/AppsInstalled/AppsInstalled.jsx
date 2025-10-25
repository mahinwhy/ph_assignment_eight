import React, { useState } from 'react';
import { FaDownload } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { toast, ToastContainer } from "react-toastify";

const AppsInstalled = ({ singleBook, readList, setReadList }) => {
    const { bookId, appName, image, downloads, ratingAvg, size } = singleBook;

    const handleUninstall = () => {
        const updatedList = readList.filter((book) => book.bookId !== bookId);
        setReadList(updatedList);
        localStorage.setItem("readList", JSON.stringify(updatedList));
        toast.success(`${appName} has been uninstalled`);
    };

    return (
        <div className='bg-white flex justify-between p-4 items-center'>
            <div className='flex'>
                <img className='w-20 h-20' src={image} alt="" />
                <div className='flex flex-col justify-center ml-4 gap-4'>
                    <h1 className='text-xl'>{appName}</h1>
                    <div className='flex gap-4'>
                        <p className='text-green-400 flex items-center'><FaDownload /> {downloads}M</p>
                        <p className='text-yellow-400 flex items-center'><FaStar /> {ratingAvg}</p>
                        <p className='text-gray-400'>{size} MB</p>
                    </div>
                </div>
            </div>
            <ToastContainer />
            <button className="btn btn-accent" onClick={handleUninstall}>Uninstall</button>
        </div>
    );
};

export default AppsInstalled;