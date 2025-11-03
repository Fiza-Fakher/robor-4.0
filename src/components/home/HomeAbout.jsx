import React from "react";
import { items } from "../../constant";
import { FaArrowRightLong } from "react-icons/fa6";

function HomeAbout() {
  return (
    <>
      <section className="flex flex-col lg:flex-row justify-center items-center pt-10 pb-20 lg:pb-70 px-4 md:px-6 lg:px-0 relative">
        <div className="flex flex-col lg:flex-row justify-center items-center lg:relative lg:left-20 gap-6 lg:gap-18">
          <img 
            src="/home/about1.jpg" 
            alt="" 
            className="rounded-2xl w-full max-w-md lg:max-w-none" 
          />
          <div className="max-w-2xl">
            <div className="flex gap-2 items-center">
              <div className="h-[1px] w-10 bg-[var(--text-primary)]"></div>
              <h3 className="uppercase text-lg md:text-xl font-semibold text-[var(--text-primary)]">
                About us
              </h3>
            </div>
            <h2 className="flex flex-col font-bold text-2xl md:text-4xl pt-4 space-y-2">
              <span>Keeping Customers Happy</span>
              <span>Intelligent Chatbots</span>
            </h2>
            <h5 className="flex flex-col text-[var(--text-secondary)] space-y-1 pt-6 md:pt-8 text-sm md:text-base">
              <span>AI-powered chatbots are transforming the way businesses</span>
              <span>customers providing instant, intelligent, and personalized</span>
              <span>automating support guiding and an enhanced customer experience.</span>
            </h5>
            <div className="w-full lg:h-40 lg:w-104 bg-[var(--secondary)] rounded-2xl flex flex-col justify-center space-y-3 px-4 md:px-6 py-4 lg:py-0 mt-6">
              {items.map((text, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 flex-shrink-0"></span>
                  <h2 className="text-black text-base md:text-lg font-medium">{text}</h2>
                </div>
              ))}
            </div>
            <button className="py-3 px-4 md:py-4 md:px-4 rounded-full text-white mt-6 md:mt-10 flex justify-center items-center gap-2 md:gap-4 bg-gradient-to-r from-purple-600 to-orange-500 text-sm md:text-base w-full sm:w-auto">
              View All Services
              <FaArrowRightLong />
            </button>
          </div>
        </div>
        <img 
          src="/home/about2.png" 
          alt="" 
          className="hidden lg:block lg:relative lg:top-80 w-60 lg:w-80 mt-8 lg:mt-0" 
        />
      </section>
    </>
  );
}

export default HomeAbout;