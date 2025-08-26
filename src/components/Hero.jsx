import {useRef, useState} from 'react'
import {HiMenuAlt3, HiOutlineInformationCircle} from 'react-icons/hi'
import {menuLinks} from '../constant/menuLinks'
import Line from './Line'
import Bg from '../assets/herobg2.png'
import {useGSAP} from "@gsap/react";
import gsap from 'gsap'

const Hero = () => {
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef(null)


    useGSAP(() => {
        gsap.to('.bg', {
            rotate: 360,
            repeat: -1,
            duration: 60,
            ease:'linear',
        })
    }, {scope: containerRef, dependencies: []})

    return (
        <div id={'home'} ref={containerRef} className='min-h-screen overflow-hidden bg-[#0f0f0f]  relative flex flex-col mb-32'>


            {/* Nav Bar */}
            <div className='flex z-[100] justify-between items-center px-8 py-4'>
                <h1 className='text-orange-500 text-2xl font-black'>Zexora®</h1>

                <div
                    className={`${isOpen ? ' border-primary' : 'border-transparent'}
            border p-2 rounded-md bg-stone-800/90 text-light `}
                >
                    <HiMenuAlt3 size={28} onClick={() => setIsOpen(!isOpen)}/>
                </div>

                {/* Menu item */}
                {isOpen && (
                    <div
                        className='p-6  duration-500 transition-discrete transition-transform rounded-xl  bg-base absolute right-24 top-16'>
                        <div className='grid grid-cols-2 gap-4 text-light'>
                            {menuLinks.map(menu => (
                                <button

                                    key={menu.id}
                                    onClick={() => {
                                        const el = document.getElementById(menu.href)
                                        el.scrollIntoView({behavior: 'smooth', block: 'start'})
                                        setIsOpen(false)
                                    }}
                                    className='w-full p-2 rounded-xl bg-dark hover:text-light hover:bg-primary duration-500 transition-colors'
                                >
                                    {menu.title}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <section className='flex z-50 flex-col flex-1 justify-between mt-8 px-8'>
                {/* Hero Content */}
                <div className='flex flex-col gap-4'>
                    <h1 className='font-black text-6xl text-light'>Where</h1>

                    <div
                        className='font-black  text-6xl items-center flex flex-col sm:flex-row gap-y-8 gap-x-1 text-light'>
                        Creativity{' '}
                        <Line className={'bg-primary w-32 h-1 mx-2 inline-block'}/>
                        Meets Function.
                    </div>
                </div>

                {/* Bottom content */}
                <div
                    className='flex flex-col sm:flex-row gap-y-8 justify-between items-center py-8 px-4 sm:p-8 border-t border-base'>
                    <HiOutlineInformationCircle
                        className='text-light'
                        size={24}
                        strokeWidth={0.8}
                    />

                    <div className='text-right text-stone-500'>
                        <p>
                            No generic <span className='text-stone-200'>websites</span>. No
                            empty <br className={'hidden sm:block'}/>
                            marketing <span className='text-stone-200'>promises</span>. Just
                            tools and <span className='text-stone-200'>strategies</span> that{' '}
                            <br className={'hidden sm:block'}/>
                            help your business <span className='text-stone-200'>
                grow
              </span>{' '}
                            and your brand <span className='text-stone-200'>shine</span>.
                        </p>
                    </div>
                </div>
            </section>

            <img src={Bg} alt={'hero img'} className={'bg w-auto absolute inset-0 m-auto'}/>

        </div>
    )
}
export default Hero
