import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {homeServiceCards} from "../../constant/index"
import { FaArrowRightLong, FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

function HomeServices() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [cardsPerView, setCardsPerView] = useState(4)

  // Responsive cards per view
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1) // Mobile
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2) // Tablet
      } else {
        setCardsPerView(4) // Desktop
      }
    }

    updateCardsPerView()
    window.addEventListener('resize', updateCardsPerView)
    return () => window.removeEventListener('resize', updateCardsPerView)
  }, [])

  const maxIndex = homeServiceCards.length - cardsPerView

  // Auto-slide
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1))
    }, 3000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, maxIndex])

  const goToNext = () => setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1))
  const goToPrev = () => setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1))
  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  return (
    <>
      <section className='bg-[var(--secondary)] py-10 md:py-20 px-4 md:px-6 lg:px-0'>
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center ml-0 lg:ml-3 gap-6 lg:gap-0'>
          {/* Text area */}
          <div>
            <div className='flex items-center gap-2 md:gap-4'>
              <div className='h-[1px] w-10 md:w-14 bg-[var(--text-primary)]'></div>
              <h3 className='text-[var(--text-primary)] text-lg md:text-xl font-semibold uppercase'>our services</h3>
            </div>
            <h2 className='flex flex-col text-2xl md:text-4xl pt-4 font-bold space-y-2'>
              <span>Deliver More Than Service We</span>
              <span>Deliver Results</span>
            </h2>
            <h6 className='flex flex-col text-[var(--text-secondary)] text-sm md:text-lg pt-4 space-y-2'>
              <span>AI technology powers a wide range of systems — from recommendation engines</span>
              <span className='hidden sm:block'>and self-driving cars to voice assistants and fraud detection tools.</span>
              <span className='sm:hidden'>and self-driving cars to voice assistants.</span>
            </h6>
          </div>
          <Link to='/services'>
            <button className='h-12 md:h-15 w-full sm:w-40 mr-0 lg:mr-2 px-4 flex gap-2 justify-center items-center border rounded-full hover:bg-[var(--text-primary)] hover:text-white transition-all duration-300 text-sm md:text-base whitespace-nowrap'>
              View All Post <FaArrowRightLong />
            </button>
          </Link>
        </div>

        {/* Slider Container */}
        <div
          className='relative overflow-hidden mt-6 md:mt-10 mx-auto max-w-7xl'
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className='flex justify-start lg:justify-center items-center gap-4 md:gap-6 transition-transform duration-700 ease-in-out px-2'
            style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}
          >
            {homeServiceCards.map((items, index) => (
              <div
                key={index}
                className='w-full sm:w-80 lg:w-110 px-4 md:px-8 py-6 h-auto md:h-105 bg-[var(--primary)] rounded-2xl flex-shrink-0 transition-all duration-500'
              >
                <img src={items.img} alt="" className="mx-auto w-12 h-12 md:w-16 md:h-16 mt-4" />
                <h2 className='text-xl md:text-2xl font-semibold pt-6 md:pt-8 text-white text-center'>{items.title}</h2>
                <h5 className='text-[var(--text-secondary)] text-base md:text-lg pt-4 text-center'>{items.des}</h5>
                <div className="flex justify-center">
                  <Link to='/services'>
                    <button className="py-2 px-4 md:py-3 md:px-5 rounded-full text-white mt-4 md:mt-6 flex justify-center items-center gap-2 bg-[var(--text-primary)] hover:opacity-90 transition-all text-sm md:text-base">
                      View All Services <FaArrowRightLong />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className='absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 bg-[var(--text-primary)] text-white p-2 md:p-3 rounded-full hover:opacity-80 transition-opacity z-10'
          >
            <FaChevronLeft size={16} className='md:w-5 md:h-5' />
          </button>
          <button
            onClick={goToNext}
            className='absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 bg-[var(--text-primary)] text-white p-2 md:p-3 rounded-full hover:opacity-80 transition-opacity z-10'
          >
            <FaChevronRight size={16} className='md:w-5 md:h-5' />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className='flex justify-center gap-2 mt-6 md:mt-8'>
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'w-6 md:w-8 bg-[var(--text-primary)]'
                  : 'w-2 bg-[var(--text-secondary)]'
              }`}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default HomeServices