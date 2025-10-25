import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const RatingsChart = ({ ratings }) => {
    console.log(ratings);

    return (
        <div className=''>
            <h3 className='text-2xl font-semibold'>Ratings</h3>
            <ResponsiveContainer width="100%" height={500}>
                <BarChart data={ratings} layout="vertical" barSize={32}>
                    <XAxis type="number" axisLine={false} tickLine={false} />
                    <YAxis dataKey="name" type="category" reversed={true} reversed axisLine={false} tickLine={false} />
                    <Bar dataKey="count" fill="#8884d8" fill="#FF8811" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RatingsChart;