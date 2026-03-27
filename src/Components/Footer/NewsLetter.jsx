import React from 'react';

const NewsLetter = () => {
    return (
        <div className='absolute '>
            <div className='  bg-gradient-to-r from-indigo-500 via-neutral-900 to-pink-500 h-[200px] absolute  top-[100px] left-[320px] w-[1200px] flex flex-col justify-center items-center rounded-3xl space-y-3'>
                <h1 className='text-4xl font-bold text-white'>Subscribe to our Newsletter</h1>
                <p className='text-gray-200'>Get the latest updates and news right in your inbox!</p>
                <div className='flex'>
                    <input type="email" placeholder="Enter Your Email" className="input w-[300px]" />
                    <button className="btn btn-neutral">Subscribe</button>
                </div>
            </div>

        </div>
    );
};

export default NewsLetter;