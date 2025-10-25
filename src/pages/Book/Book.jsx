import React, { use } from 'react';
import { FaStarHalfAlt } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    const { bookId, appName, downloads, image, ratingAvg } = singleBook;

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-80 border-none p-4">
                <figure className='bg-gray-100 w-full mx-auto rounded-lg'>
                    <img
                        className='h-[316px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body p-0">
                    <h2 className="card-title mt-4">
                        {appName}
                    </h2>
                    <div className="card-actions justify-between">
                        <div className="badge badge-soft badge-success"><FaDownload /> {downloads}M</div>
                        <div className="badge badge-soft badge-warning"><FaStarHalfAlt /> {ratingAvg}</div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;