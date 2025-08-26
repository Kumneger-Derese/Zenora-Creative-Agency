import { BsFillStarFill } from 'react-icons/bs'
import { aboutDetails } from '../constant/about'
import BgImage from '../assets/cta-bbl.png'
import {useRef} from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";

const About = () => {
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
    <div id={'about'} ref={containerRef} className='mb-32 flex flex-col gap-y-8'>
      {/* About Header */}
      <div className='flex flex-col sm:flex-row gap-4 items-start'>
        <p className='flex-1 sm:flex-1/4 text-stone-500 flex gap-x-1 items-center'>
          <BsFillStarFill size={10} color='white' /> About Zexora
        </p>

        <div className='flex-1 sm:flex-3/4'>
          <h1 className='text-stone-500  text-3xl sm:text-4xl'>
            Delivering <span className='text-stone-50'>impactful</span> results
            on every project, with a sharp focus on both{' '}
            <span className='text-stone-50'>design excellence</span> and{' '}
            <span className='text-stone-50'>functional</span> performance.
          </h1>
        </div>
      </div>

      {/* About Details */}
      <section className='flex flex-col lg:flex-row gap-x-4 gap-y-12 mt-8'>
        {/* Left section */}
        <div className='flex-1 md:flex-1/2 border relative border-base rounded-xl flex items-center justify-center text-white bg-base'>
           <img src={BgImage} alt={'img'} className={'lg:w-full h-80 overflow-clip bg brightness-60 contrast-150 sm:h-96  lg:h-full object-cover bg-cover'}/>

          <div className='flex flex-col absolute bottom-8 left-8'>
            <p className='text-sm font-semibold'>Zexora®</p>
            <h1 className='font-bold text-xl mb-2'>
              One Idea, Infinite <br />
              solution.
            </h1>

            <button className='bg-primary hover:bg-secondary duration-300 transition-colors hover:text-primary rounded-4xl px-4 py-1.5 flex items-center gap-x-1'>
              <BsFillStarFill size={10} />
              Book an Appointment
            </button>
          </div>
        </div>

        {/* Details */}
        <div className='flex-1 md:flex-1/2  will-change-transform grid grid-cols-1 sm:grid-cols-2 gap-4'>
          {aboutDetails.map(about => (
            <div
              key={about.id}
              className={`flex flex-col  gap-y-12 p-4 py-8 rounded-xl hover:scale-105 transform duration-500 transition-transform
                ${
                  about.id === 1
                    ? 'bg-primary'
                    : 'bg-base border border-stone-600'
                }
                 `}
            >
              <div className='font-semibold text-light'>
                {/* <h1 className='text-4xl'>{about.result}</h1> */}
                <h3 className='text-4xl'>
                  {about.id !== 1
                    ? about.result.slice(0, about.result.length - 1)
                    : about.result}
                  <span className='text-stone-400'>
                    {about.id !== 1 &&
                      about.result.charAt(about.result.length - 1)}
                  </span>
                </h3>
                <h3>{about.title}</h3>
              </div>

              <div
                className={`   ${
                  about.id === 1 ? 'text-stone-50' : 'text-stone-400'
                }`}
              >
                <p>{about.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
export default About
