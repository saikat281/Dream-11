import React from 'react';
import logo from '../../assets/logo-footer.png'
const FooterInfo = () => {
    return (
        <footer className="footer sm:footer-horizontal  text-base-content p-10 absolute mt-[200px] bg-[#06091A] text-white pt-[250px] flex flex-col">
            <div className='flex justify-center w-11/12 mx-auto '>
                <img src={logo} alt="" />
            </div>


            <div className='max-w-[1400px] mx-auto flex justify-between  w-[1400px] mt-[60px]'>
                <nav>
                    <h6 className="footer-title">About Us</h6>
                    <p>We are a passionate team dedicated to <br /> providing the best services to our customers.</p>

                </nav>
                <nav>
                    <h6 className="footer-title">Quick Links</h6>
                    <ul className='flex flex-col'>
                        <li className="link link-hover">About us</li>
                        <li className="link link-hover">Contact</li>
                        <li className="link link-hover">Jobs</li>
                        <li className="link link-hover">Press kit</li>
                    </ul>

                </nav>
                <form>
                    <h6 className="footer-title">Subscribe</h6>
                    <p className='mb-3'>Subscribe to our newsletter for the latest updates.</p>
                    <fieldset className="w-80">
                        <label>Enter your email address</label>
                        <div className="join">
                            <input
                                type="text"
                                placeholder="username@site.com"
                                className="input input-bordered join-item" />
                            <button className="btn btn-primary join-item">Subscribe</button>
                        </div>
                    </fieldset>
                </form>
            </div>

        </footer>
    );
};

export default FooterInfo;