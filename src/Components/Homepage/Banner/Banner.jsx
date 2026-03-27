import React from 'react';
import bannerImg from '../../../assets/banner-main.png'
const Banner = () => {
    return (
        <div className='min-h-[60vh] w-[1400px] mx-auto rounded-2xl  bg-gradient-to-r from-indigo-500 via-neutral-900 to-pink-500 flex flex-col justify-center items-center space-y-3'>
            <img className='w-[300px] h-[250px]'  src={bannerImg} alt="" />
            <h1 className='text-3xl font-bold text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='font-semibold text-gray-200'>Beyond Boundaries Beyond Limits</p>
            <button className="btn bg-[#E7FE29]">Claim Free Credit</button>
        </div>
    );
};

export default Banner;