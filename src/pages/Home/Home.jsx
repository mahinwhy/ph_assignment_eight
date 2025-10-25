import React from 'react';
import Banner from '../../components/Banner/Banner';
import Books from '../Books/Books';
import { Link, useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    console.log(data);
    const allApps = <>
        <Link to='/about' className='flex gap-1 items-center'>
            <a className="btn text-white bg-gradient-to-br from-[#632EE3] to-[#9F62F2] px-10 py-4">Show All</a>
        </Link>
    </>

    return (
        <div className='bg-gray-200 pb-10'>
            <Banner></Banner>
            <Books data={data}></Books>
            <div className="flex justify-center mt-10">
                {allApps}
            </div>
        </div>
    );
};

export default Home;