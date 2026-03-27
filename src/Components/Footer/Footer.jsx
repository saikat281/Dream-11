import React from 'react';
import FooterInfo from './FooterInfo';
import NewsLetter from './NewsLetter';

const Footer = () => {
    return (
        <div className='relative bg-base-200 mt-[100px]'>
            <FooterInfo></FooterInfo>

            <NewsLetter></NewsLetter>


        </div>



    );
};

export default Footer;