import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utility/addToDB';
import Book from '../Book/Book';
import AppsInstalled from '../../components/AppsInstalled/AppsInstalled';

const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState("");
    const data = useLoaderData();

    useEffect(() => {
        const storedBookData = getStoredBook();
        const ConvertedStoredBooks = storedBookData.map(id => parseInt(id))
        const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.bookId));
        setReadList(myReadList)
    }, [])

    const handleSort = (type) => {
        setSort(type);
        if (type === 'High-to-Low') {
            const sortedByPage = [...readList].sort((a, b) => b.downloads - a.downloads);
            setReadList(sortedByPage);
            console.log(sortedByPage);
        }
        if (type === "Low-to-High") {
            const sortedByRating = [...readList].sort((a, b) => a.downloads - b.downloads);
            setReadList(sortedByRating);
        }
    }

    return (
        <div className='py-20 bg-base-200 '>
            <div className='max-w-6xl mx-auto'>
                <div className='mb-10 flex flex-col gap-4 items-center justify-center'>
                    <h1 className='text-[#001931] text-5xl font-bold'>Your Installed Apps</h1>
                    <p className='text-[#627382] text-xl'>Explore All Trending Apps on the Market developed by us</p>
                </div>
                <div className='flex justify-between'>
                    <div className='text-2xl font-semibold'>
                        {readList.length} Apps Found
                    </div>
                    <details className="dropdown">
                        <summary className="btn m-1">Sort by Downloads: {sort ? sort : ""}</summary>
                        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                            <li><a onClick={() => handleSort("High-to-Low")}>High-to-Low</a></li>
                            <li><a onClick={() => handleSort("Low-to-High")}>Low-to-High</a></li>
                        </ul>
                    </details>
                </div>
                <div className='flex flex-col gap-4'>
                    {
                        readList.map(book =>
                            <AppsInstalled key={book.bookId} singleBook={book} readList={readList} setReadList={setReadList}></AppsInstalled>
                        )
                    }
                </div>
            </div>

        </div>
    );
};

export default ReadList;