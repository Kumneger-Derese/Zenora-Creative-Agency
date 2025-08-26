/* eslint-disable no-unused-vars */
import { BsFillStarFill, BsDot } from 'react-icons/bs'
import Line from './Line'
import { processes } from '../constant/process'

const Process = () => {
  return (
    <div id={'services'} className='bg-[#0f0f0f] px-8 py-12 mb-32'>
      {/* About Header */}
      <div className='flex flex-col sm:flex-row gap-4 items-start'>
        <p className='flex-1/4 text-stone-500 flex gap-x-1 items-center'>
          <BsFillStarFill size={10} color='white' /> Work Process
        </p>

        <div className='flex-3/4'>
          <h1 className='text-stone-500 font-bold text-3xl sm:text-4xl'>
            Our approach is{' '}
            <span className='text-stone-50'>straightforward.</span> We
            prioritize <span className='text-stone-50'>functionality, </span>
            speed, and clarity{' '}
            <Line
              className={'w-8 h-1 mx-1 inline-flex align-middle bg-primary'}
            />{' '}
            delivering purposeful{' '}
            <span className='text-stone-50'>solutions</span> without the clutter
            of unnecessary complexity.
          </h1>
        </div>
      </div>

      <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16'>
        {processes.map(({ id, title, content, count, image: Icon, other }) => (
          <div
            className={`p-4 relative rounded-xl flex flex-col gap-y-4 ${
              id === 1 ? 'bg-primary' : 'bg-secondary'
            } transition-transform duration-300 hover:scale-105`}
            key={id}
          >
            <p
              className={`font-semibold absolute top-4 right-4 ${
                id !== 1 ? 'text-stone-500' : 'text-stone-50'
              }`}
            >
              {count}
            </p>

            <div className='flex flex-col gap-y-1 mt-8'>
              <Icon
                size={42}
                className={`${id !== 1 ? 'text-stone-500' : 'text-stone-50'}`}
              />
              <h1 className='text-2xl font-bold text-light'>{title}</h1>
            </div>

            <p
              className={`mb-4 w-full ${
                id !== 1 ? 'text-stone-500' : 'text-stone-50'
              }`}
            >
              {content}
            </p>

            <ul className='flex flex-col gap-1 text-light mt-4'>
              {other.map((item, i) => (
                <li key={i} className='flex items-center'>
                  <BsDot size={28} /> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}
export default Process
