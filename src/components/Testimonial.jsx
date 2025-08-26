import Line from "./Line.jsx";
import {useState} from "react";
import {BiPlay} from "react-icons/bi";
import {BsFillStarFill} from "react-icons/bs";
import {testimonials} from "../constant/testimonials.js";
import {HiChevronLeft, HiChevronRight} from "react-icons/hi2";
import Image1 from '../assets/wave1.jfif'


const Testimonial = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const testimonial = testimonials[currentIndex];

    const nextTestimonial = () => {
        setCurrentIndex(prevIndex =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    }

    const prevTestimonial = () => {
        setCurrentIndex(prevIndex =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
    }

    return (
        <div id={'caseStudy'} className={'flex flex-col gap-y-12 pb-32'}>
            {/* Testimonial Header */}
            <div className='flex flex-col sm:flex-row gap-4 items-start'>
                <p className='flex-1/4 text-stone-500 flex gap-x-1 items-center'>
                    <BsFillStarFill size={10} color='white'/> Case Study
                </p>

                <div className='flex-3/4'>
                    <h1 className='text-stone-500 font-bold text-4xl'>
                        What our <span className='text-stone-50'>clients</span> think about <br/>
                        <span className='text-stone-50'>Awesome.</span> services.
                    </h1>
                </div>
            </div>

            {/* Testimonial list*/}
            <section className={'flex flex-col gap-y-4'}>
                {/*First box*/}
                <div className={'flex flex-col sm:flex-row gap-y-8 gap-x-4 min-h-64 '}>
                    {/*Large box*/}
                    <div
                        className={'flex-1 sm:flex-8/12 lg:flex-3/4 relative  text-stone-300 border border-base bg-zinc-950 rounded-xl'}>
                        <img src={Image1} alt="Testimg" className={'w-full h-64  rounded-xl object-cover'}/>

                        <h1 className={'text-stone-300 font-bold text-2xl absolute top-8 left-4'}>
                            What I love about Zexora <br/>
                            Agency is they
                        </h1>

                        <div className={`bg-stone-500/60 rounded-full p-2  absolute bottom-4 right-4`}>
                            <BiPlay size={32}/>
                        </div>
                    </div>

                    {/*Small box*/}
                    <div
                        className={'flex-1 sm:flex-4/12 lg:flex-1/4  flex flex-col justify-between bg-base px-4 py-8 rounded-xl'}>
                        <div className={'text-stone-100 mb-8'}>
                            <h1 className={'font-bold text-3xl'}>98<span className={'text-stone-500 text-2xl'}>%</span>
                            </h1>
                            <h2 className={'font-medium'}>Sales Boosted</h2>
                        </div>

                        <p className={'text-stone-500'}>
                            Sales boosted significantly over the last quarter, driven by a combination
                            of targeted marketing campaigns.
                        </p>
                    </div>
                </div>

                {/*Second box*/}
                <div className={'flex flex-col sm:flex-row gap-y-8 gap-x-4'}>
                    {/*Small box*/}
                    <div
                        className={'flex-1 sm:flex-4/12 lg:flex-1/4 flex text-stone-100 flex-col justify-between bg-primary px-4 py-8 rounded-xl'}>
                        <div className={'mb-8'}>
                            <h1 className={'font-bold text-3xl'}>100<span className={' text-2xl'}>%</span></h1>
                            <h2 className={'font-medium'}>Client Satisfaction</h2>
                        </div>

                        <p>
                            Client satisfaction is at the heart of everything we do, We go above and
                            beyond expectation.
                        </p>
                    </div>

                    {/*Large box*/}
                    <div
                        className={'flex-1 sm:flex-8/12 lg:flex-3/4 text-stone-300 flex flex-col justify-between bg-base p-4 rounded-xl'}>

                        <p className={'font-semibold italic text-lg mb-16 sm:mb-0'}>{'" '}{testimonial.quote}{' "'}</p>

                        <div className={'flex items-center justify-between'}>
                            <div className={'flex gap-x-2 items-center'}>
                                <Line className={'w-12 h-0.5 bg-primary'}/>
                                <h2 className={'font-semibold'}>{testimonial.client}</h2>
                            </div>

                            {/*Action Button*/}
                            <div className={'flex gap-x-4 items-center'}>
                                <div
                                    className={'p-2 rounded-xl bg-dark hover:text-primary duration-300 transition-colors'}>
                                    <HiChevronLeft size={20} strokeWidth={1.2} onClick={prevTestimonial}/>
                                </div>
                                <div
                                    className={'p-2 rounded-xl bg-dark hover:text-primary duration-300 transition-colors'}>
                                    <HiChevronRight size={20} strokeWidth={1.2} onClick={nextTestimonial}/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Testimonial;