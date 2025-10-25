import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';
import { Link } from 'react-router';

const Books = ({ data }) => {
    const [allBooks, setAllBooks] = useState([]);

    return (
        <div className='bg-gray-200 pt-10 pb-[80px]'>
            <div className='mt-20 mb-10'>
                <h1 className='text-5xl font-bold text-center mb-4'>Trending Apps</h1>
                <p className='textarea-lg text-center text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            </div>

            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto'>
                    {
                        data.slice(0, 8).map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;