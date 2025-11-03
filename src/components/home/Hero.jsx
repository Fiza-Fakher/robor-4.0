import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowDown } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <>
      <section className="bg-gradient-to-tr from-purple-950 via-purple-800 to-fuchsia-600 text-white flex flex-col lg:flex-row justify-center items-center pt-6 md:pt-10 px-4 md:px-6 overflow-hidden pb-5">    
        <div className="flex-1 max-w-2xl lg:relative lg:left-5 text-center lg:text-left">

          <h3 className="text-2xl md:text-4xl font-semibold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
            Driven by AI Chatbots
          </h3>
          <h1 className="font-bold text-4xl md:text-7xl flex flex-col pt-2">
            <span>AI Chatbots for</span> <span>Effortless</span>
          </h1>
          <h6 className="flex flex-col pt-4 space-y-2 text-[var(--secondary)] text-sm md:text-base">
            <span>
              AI-powered chatbots are transforming the way businesses connect
              with
            </span>
            <span>
              customers providing instant, intelligent, and personalized
              responses
            </span>
            <span>support guiding and an enhanced customer experience.</span>
          </h6>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 mt-6">
            <Link to='/projects'>
              <button className="bg-gradient-to-r from-purple-600 to-orange-500 flex justify-center items-center gap-2 py-3 px-4 md:py-4 md:px-4 rounded-full text-sm md:text-base w-full sm:w-auto whitespace-nowrap">
                Discover More
                <FaArrowRightLong />
              </button>
            </Link>
            <Link to='/contact'>
              <button className="bg-transparent border-2 border-white flex justify-center items-center gap-2 py-3 px-4 md:py-4 md:px-6 rounded-full text-sm md:text-base w-full sm:w-auto whitespace-nowrap">
                Contact Us <FaArrowRightLong />
              </button>
            </Link>
          </div>
          <div className="flex gap-3 md:gap-4 bg-white text-black h-10 md:h-12 items-center justify-around w-full max-w-xs mx-auto lg:mx-0 lg:w-50 pl-2 pr-2 mt-8 lg:mt-0 lg:relative lg:top-16 rounded-full">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
              <FaFacebookF size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500">
              <FaTwitter size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
              <FaInstagram size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700">
              <FaLinkedin size={20} className="md:w-6 md:h-6" />
            </a>
          </div>

        </div>

        
        <div className="hidden lg:flex flex-col items-center mx-8 relative top-45">
          
          <h3 className="text-white font-semibold tracking-wider [writing-mode:vertical-rl] mb-2">
            Scroll Down
          </h3>

          
          <div className="w-10 h-14 flex items-center justify-center rounded-full bg-gradient-to-t from-purple-600 to-pink-500 cursor-pointer hover:scale-110 transition mt-2">
            <FaArrowDown className="text-white" size={20} />
          </div>
        </div>

       
        <div className="flex-1 flex justify-center items-center lg:relative lg:left-14 mt-8 lg:mt-0">
          <img src="/home/hero.png" alt="" className="max-w-full h-auto w-full md:w-4/5 lg:w-full" />
        </div>
      </section>
    </>
  );
}

export default Hero;