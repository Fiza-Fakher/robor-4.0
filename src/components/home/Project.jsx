import React from 'react'
import { project } from '../../constant'
import { Link } from 'react-router-dom'

function Project() {
  return (
    <>
      <section className='py-6'>
        <div className='flex items-center gap-2 px-6'>
          <div className='h-[1px] w-10 bg-[var(--text-primary)]'></div>
          <h2 className='uppercase text-xl text-[var(--text-primary)] font-semibold'>project</h2>
        </div>

        <h2 className='font-bold text-4xl pt-2 px-6'>Our Projects & Case Studies</h2>

        {/* Responsive Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4'>
          {project.map((item, index) => (
            <div key={index} className='px-6 sm:px-12 rounded-2xl py-8'>
              <Link to='/projects'>
                <img
                  src={item.img}
                  alt={item.title}
                  className='rounded-3xl transition-transform duration-300 hover:scale-105 cursor-pointer w-full'
                />
              </Link>

              <Link to='/projects'>
                <h2 className='text-xl text-[var(--text-secondary)] pt-6 sm:pt-10 px-2 sm:px-4'>
                  {item.title}
                </h2>
              </Link>

              <h4 className='capitalize text-3xl sm:text-4xl font-medium pt-4 sm:pt-6 px-2 sm:px-4 transition-all duration-500 hover:text-[var(--text-primary)] cursor-pointer'>
                {item.des}
              </h4>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Project
