/* eslint-disable no-unused-vars */
import { BsFillStarFill, BsStarFill } from 'react-icons/bs'
import Line from './Line'
import { projects } from '../constant/projects'
import { HiArrowUpRight } from 'react-icons/hi2'

const Projects = () => {
  return (
    <div id={'projects'} className='min-h-screen mb-32'>
      {/* Projects Header */}
      <div className='flex items-start flex-col sm:flex-row gap-4'>
        <p className='flex-1/4 text-stone-500 flex gap-x-1 items-center'>
          <BsFillStarFill size={10} color='white' /> Zexora Projects
        </p>

        <div className='flex-3/4 flex flex-col'>
          <h1 className='text-stone-500 font-bold text-5xl'>
            Impactful <span className='text-stone-50'>Projects</span>
          </h1>

          <div className='self-end flex flex-col sm:flex-row items-end sm:items-center gap-x-8 mt-12'>
            <Line className='w-64 bg-primary h-0.5 my-4 sm:my-0' />

            <div className='text-stone-500'>
              <p className='lg:text-center text-right'>
                We help{' '}
                <span className='text-stone-50'>founders, startups </span>{' '}
                <br className={'hidden lg:block'} />
                and businesses turn their{' '}
                <span className='text-stone-50'>ideas</span> into reality
                through <br className={'hidden lg:block'} /> strategy, design and{' '}
                <span className='text-stone-50'>collaboration.</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <section className='flex flex-col gap-4 mt-12'>
        {projects.map(({ id, icon: Icon, image, title, content, details }) => (
          <div key={id} className='flex flex-col sm:flex-row gap-4'>
            <div className='flex-1/2 flex flex-col gap-y-2 p-4 border border-stone-600 rounded-lg bg-base text-stone-50'>
              <p className='p-1.5  rounded-4xl bg-secondary w-fit mb-2'>
                <Icon size={24} className='' />
              </p>
              <h1 className='font-bold text-2xl'>{title}</h1>
              <p className='text-stone-500'>{content}</p>
              <hr className='text-secondary my-4' />

              {/* Details */}
              <div className='flex flex-wrap gap-y-8 justify-between items-center'>
                <div className='flex flex-col gap-y-2'>
                  <h3 className='text-stone-500 flex items-center'>
                    <BsStarFill size={8} className='text-stone-400' /> LIVE SITE
                  </h3>
                  <p className='flex items-baseline gap-x-0.5'>
                    {details.url} <HiArrowUpRight size={10} strokeWidth={1.4} />
                  </p>
                </div>

                <div className='flex flex-col gap-y-2'>
                  <h3 className='text-stone-500 flex items-center'>
                    <BsStarFill size={8} className='text-stone-400' /> PUBLISHED
                  </h3>
                  <p>&copy;{details.publishedAt}</p>
                </div>

                <div className='flex flex-col gap-y-2'>
                  <h3 className='text-stone-500 flex items-center'>
                    <BsStarFill size={8} className='text-stone-400' /> INDUSTRY
                  </h3>
                  <p>{details.industry}</p>
                </div>
              </div>

              <hr className='text-secondary my-4' />

              <button className='bg-primary hover:bg-secondary duration-300 transition-colors hover:text-primary rounded-4xl px-6 py-2 w-fit font-bold'>
                View Project
              </button>
            </div>

            <div className='flex-1/2'>
              <img
                src={image}
                alt='project image'
                className='w-full h-96 object-cover rounded-lg'
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
export default Projects
