import React from 'react';
import {HiArrowRight, HiChevronDown} from "react-icons/hi2";
import {footerData} from "../constant/footer.js";
import {FaLinkedinIn} from "react-icons/fa";
import {FaBehance} from "react-icons/fa6";

const Footer = () => {
    return (
        <div className={'flex flex-col'}>
            <div className={'flex flex-col sm:flex-row gap-8 mb-12'}>
                {/*Box*/}
                <div
                    className={'sm:w-2/6 w-full text-stone-50 size-72 px-4 py-6 flex flex-col justify-between rounded-xl bg-primary'}>
                    <h1 className={'text-stone-50 font-bold text-2xl'}>
                        Subscribe to our <br/>
                        newsletter
                    </h1>

                    <div className={'flex'}>
                        <input
                            type={'email'}
                            placeholder={'johndoe@gmail.com'}
                            className={'border-b-2 focus:caret-black border-b-stone-50 w-full outline-none'}
                        />

                        <HiArrowRight strokeWidth={1.2} className={'-ml-4'}/>
                    </div>
                </div>

                {/*Links*/}
                <div className={'flex w-full sm:w-4/6 flex-col text-light'}>

                    {/*title list*/}
                    <div className={'flex justify-between items-center'}>
                        {
                            footerData.map((data) => (
                                <h1 key={data.title}
                                    className={`text-stone-500 uppercase text-lg font-semibold ${data.title === 'Resources' && 'mr-7'} `}>
                                    {data.title}
                                </h1>
                            ))
                        }
                    </div>

                    {/*divider*/}
                    <div className={'h-0.5 my- bg-stone-500 w-full'}/>

                    {/*List*/}
                    <div className={'flex mb-12 justify-between gap-x-8 w-full'}>
                        {
                            footerData.map((item) => (
                                <div className={'flex flex-col'} key={item.title}>
                                    {
                                        item.links.map((link, index) => (
                                            <p key={index}>{link}</p>
                                        ))
                                    }

                                </div>
                            ))
                        }
                    </div>

                    {/*Contact Info*/}
                    <div className={'flex flex-col sm:flex-row gap-y-12 items-center justify-between'}>

                        <section className={'flex space-x-6 items-center'}>
                            <div>
                                <h1 className={'text-stone-500 text-lg'}>CALL</h1>
                                <p className={'text-stone-50'}>+1891989-11-92</p>
                            </div>

                            <div>
                                <h1 className={'text-stone-500 text-lg'}>E-MAIL US</h1>
                                <p className={'text-stone-50'}>info@zexora.com</p>
                            </div>
                        </section>

                        <div className={'flex gap-x-2 items-center'}>
                            <div className={'border border-stone-500 rounded-full p-2'}>
                                <FaLinkedinIn/>
                            </div>

                            <div className={'border border-stone-500 rounded-full p-2'}>
                                <FaBehance/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/*End footer*/}
            <div
                className={'flex flex-col sm:flex-row text-stone-400 justify-between py-4 border-t border-t-base items-center'}>
                <p>
                    &copy;2025 Zexora Agency
                </p>

                <div className={'flex items-center gap-x-0.5'}>
                    <span>En</span> <HiChevronDown/>
                </div>
            </div>
        </div>
    );
};

export default Footer;