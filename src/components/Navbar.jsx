import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { CgMenuGridO } from "react-icons/cg";
import { links } from "../constant";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="flex items-center justify-between bg-gradient-to-tr from-purple-950 via-purple-800 to-fuchsia-600 text-white py-4 md:py-6 px-2 md:px-4">

        <Link to="/" className="flex-shrink-0">
          <img src="logo.png" alt="" className="ml-2 h-8 md:h-10 w-auto"/>
        </Link>

        <ul className='hidden lg:flex gap-6'>
            {links.map((item, index) => (
              <li key={index} className='font-semibold text-lg'>
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
        </ul>

        <div className="flex justify-center items-center mr-1 gap-2">
          <Link to='/contact'> 
            <button className="flex justify-center items-center gap-1 font-semibold bg-gradient-to-r from-purple-600 to-orange-500 py-2 px-3 md:py-4 md:px-6 rounded-full text-sm md:text-base whitespace-nowrap">
              <span className="hidden sm:inline">Get Started Now</span>
              <span className="sm:hidden">Start</span>
              <FaArrowRightLong size={18} className="md:w-[22px] md:h-[22px]" />
            </button>
          </Link>
          
          <div className="border border-[var(--secondary)] rounded-full h-10 w-10 md:h-12 md:w-12 flex items-center justify-center flex-shrink-0">
            <CgMenuGridO size={24} className="md:w-[30px] md:h-[30px]" />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;