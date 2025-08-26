import React, {useRef} from 'react';
import {BsFillStarFill} from "react-icons/bs";
import CTABUBLE from '../assets/ctaself.png'
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

const CallToAction = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.to('.bg', {
            rotate: 360,
            repeat: -1,
            duration: 60,
            ease:'linear',
        })
    }, {scope: containerRef, dependencies: []})

    return (
        <div id={'contacts'} ref={containerRef} className={'px-8 py-32 mb-32 relative  flex items-center justify-center bg-[#0f0f0f]'}>

            <img src={CTABUBLE} alt="CTABUBLE"
                 className={' bg absolute -rotate-90 m-auto brightness-90 contrast-200 flex justify-center items-center inset-0'}/>
            {/* About Header */}
            <div className='flex flex-col sm:flex-row gap-4 z-50 items-start'>
                <p className='flex-1/4 text-stone-500 flex gap-x-1 items-center'>
                    <BsFillStarFill size={10} color='white'/> Work with Zexora
                </p>

                <div className='flex-3/4 flex flex-col gap-y-8'>
                    <h1 className='text-stone-500 font-bold text-3xl sm:text-4xl'>
                        Have a bold idea or a{' '}
                        <span className='text-stone-50'>product vision?</span><br className={'hidden lg:block'}/> We
                        help founders, startups, and businesses turn their <span className='text-stone-50'>ideas</span>{' '}
                        into reality through <span className='text-stone-50'>strategy,</span>{' '}
                        design and collaboration.
                    </h1>

                    <button className={`bg-primary text-lg text-white hover:bg-secondary duration-300 transition-colors 
                    hover:text-primary rounded-4xl px-6 py-2 w-fit font-bold`}>
                        Let's Work Together
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CallToAction;