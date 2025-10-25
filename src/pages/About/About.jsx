import React, { Suspense, useState } from 'react';
import { useLoaderData } from 'react-router';
import Books from '../Books/Books';
import Book from '../Book/Book';

const About = () => {
    const data = useLoaderData();

    const [searchTerm, setSearchTerm] = useState("");
    const filteredData = data.filter((item) =>
        item.appName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='bg-gray-200 pt-10 pb-[80px]'>
            <div className='mt-20 mb-10'>
                <h1 className='text-5xl font-bold text-center mb-4'>Our All Applications</h1>
                <p className='textarea-lg text-center text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            <div className='flex justify-between max-w-7xl mx-auto mb-6'>
                <div className='text-2xl font-semibold'>
                    {data.length} Apps Found
                </div>

                <label className="input bg-transparent">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input
                        type="search"
                        className="grow"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </label>
            </div>

            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto'>
                    {filteredData.length > 0 ? (
                        filteredData.map((singleBook) => (
                            <Book key={singleBook.bookId} singleBook={singleBook} />
                        ))
                    ) : (
                        <p className='col-span-full text-center text-gray-500'>No App Found</p>
                    )}
                </div>
            </Suspense>
        </div>
    );
};

export default About;