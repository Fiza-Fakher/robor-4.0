import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { MdPersonOutline } from "react-icons/md";
import { CiCalendar } from "react-icons/ci";
import { Link } from "react-router-dom";
import { homeBlogs } from "../../constant";

function Blog() {
  const brandIcons = [
    "/home/brand1.svg",
    "/home/brand2.svg",
    "/home/brand3.svg",
    "/home/brand4.svg",
    "/home/brand5.svg",
    "/home/brand6.svg",
  ];

  return (
    <>
      <section className="pt-20 pb-20 bg-[var(--secondary)] px-4 sm:px-6 md:px-10">
        <div className="flex flex-col sm:flex-row justify-start sm:items-center gap-4 sm:gap-6">
          <h5 className="uppercase text-lg sm:text-xl font-semibold text-[#6D30FB]">
            Who we are?
          </h5>
          <div className="w-24 sm:w-30 h-[1px] bg-black"></div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-6">
          <h1 className="font-bold text-3xl sm:text-5xl md:text-6xl mb-4 md:mb-0">
            Our Latest News & Blog
          </h1>
          <Link to="/blog">
            <button className="h-12 px-6 sm:px-8 flex justify-center items-center rounded-full gap-3 border border-gray-400 hover:bg-[var(--text-primary)] cursor-pointer hover:text-[var(--primary)] transition-transform duration-500">
              View All Post <FaArrowRight />
            </button>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row  justify-center items-center gap-8 mt-10">
          {homeBlogs.map((blog, index) => (
            <div key={index} className="w-full sm:w-[90%] md:w-[70%] lg:w-104">
              <Link to="/blog">
                <img
                  src={blog.img}
                  alt=""
                  className="rounded-3xl hover:scale-105 transform transition duration-300 w-full"
                />
              </Link>

              <div className="flex flex-wrap items-center gap-4 pt-6">
                <h4 className="flex items-center gap-2 text-base sm:text-lg text-gray-500 hover:text-[#6D30FB] cursor-pointer">
                  <MdPersonOutline size={22} className="text-[#6D30FB]" />
                  {blog.author}
                </h4>

                <h4 className="flex items-center gap-2 text-base sm:text-lg text-gray-500 hover:text-[#6D30FB] cursor-pointer">
                  <CiCalendar size={22} className="text-[#6D30FB]" />
                  {blog.date}
                </h4>
              </div>

              <Link to="/blog">
                <h2 className="text-xl sm:text-2xl font-bold w-full pt-6">
                  {blog.title}
                </h2>
              </Link>

              <div className="cursor-pointer group flex flex-col pt-6">
                <Link to="/blog">
                  <h5 className="gap-2 text-lg font-semibold flex group-hover:text-[#6D30FB]">
                    Read More <FaArrowRight size={20} className="mt-1" />
                  </h5>
                </Link>
                <div className="h-[1px] mt-1 w-28 bg-black transition-all duration-300 group-hover:w-22 group-hover:bg-[#6D30FB]"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="flex  justify-center items-center gap-6 sm:gap-8 py-10 sm:py-20 px-4">
        {brandIcons.map((item, index) => (
          <div
            key={index}
            className="w-36 sm:w-48 md:w-60 h-20 sm:h-24 md:h-28 border border-[var(--text-secondary)] rounded-full flex justify-center items-center bg-white transition-all duration-300"
          >
            <img
              src={item}
              alt=""
              className="hover:scale-105 transform transition duration-500 w-20 sm:w-28 md:w-32"
            />
          </div>
        ))}
      </section>
    </>
  );
}

export default Blog;
