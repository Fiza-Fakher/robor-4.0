import React from "react";
import FastMarquee from "react-fast-marquee";
import { LuSparkle } from "react-icons/lu";

function WhyChoose() {
  const whoContent = [
    "Content Generator",
    "AI Image Generator",
    "AI Technology",
    "Generate With Ease",
  ];

  return (
    <>
      <section>
        {/* MARQUEE SECTION */}
        <section className="bg-[var(--secondary)] text-black flex justify-start items-center w-full h-16 sm:h-20 lg:h-30 mt-10 sm:mt-12 text-lg sm:text-2xl capitalize font-bold overflow-y-hidden">
          <FastMarquee>
            {whoContent.map((items, index) => (
              <div key={index} className="flex justify-start items-center ml-6">
                <h1 className="text-2xl sm:text-3xl lg:text-5xl hover:text-[var(--text-primary)] cursor-pointer">
                  {items}
                </h1>
                <LuSparkle className="ml-2 text-[#6D30FB] text-xl sm:text-2xl lg:text-3xl" />
              </div>
            ))}
          </FastMarquee>
        </section>

        {/* WORK PROCESS SECTION */}
        <section className="bg-black text-[var(--primary)] flex flex-col lg:flex-row justify-center items-center py-16 sm:py-20 lg:py-26 mt-10 sm:mt-16 gap-8 lg:gap-10 px-4 sm:px-6 lg:px-10">
          {/* IMAGE */}
          <img
            src="/home/chose.jpg"
            alt=""
            className="rounded-2xl w-full sm:w-[80%] md:w-[70%] lg:w-auto"
          />

          {/* TEXT CONTENT */}
          <div className="lg:w-1/2 w-full relative lg:left-10 mt-10 lg:mt-0">
            <div className="flex items-center gap-4 mb-4">
              <h5 className="uppercase text-sm font-semibold text-[var(--text-primary)] tracking-wider">
                Work Process
              </h5>
              <div className="w-16 h-[1px] bg-black"></div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--primary)] leading-tight mb-6">
              How Does it Work?
            </h1>

            <p className="text-[var(--text-secondary)] mb-10 leading-relaxed text-base sm:text-lg">
              Choosing us means partnering with a forward-thinking team that’s
              invested in your success as you are. Together, we’ll unlock the
              full potential of AI to transform your business.
            </p>

            {/* PROCESS STEPS */}
            <div className="space-y-8 relative border-l-2 border-[#6D30FB] pl-8 sm:pl-10">
              {/* STEP 1 */}
              <div className="relative">
                <div className="absolute -left-10 sm:-left-12 -top-1 w-8 sm:w-10 h-8 sm:h-10 rounded-full border-2 border-[#6D30FB] bg-white flex justify-center items-center font-semibold text-[#6D30FB] text-sm sm:text-base">
                  1
                </div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  Discovery and Strategy
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base">
                  We start with in-depth discussions to understand your
                  challenges, goals, and business processes.
                </p>
              </div>

              {/* STEP 2 */}
              <div className="relative">
                <div className="absolute -left-10 sm:-left-12 -top-1 w-8 sm:w-10 h-8 sm:h-10 rounded-full border-2 border-[#6D30FB] bg-white flex justify-center items-center font-semibold text-[#6D30FB] text-sm sm:text-base">
                  2
                </div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  Development & Implementation
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base">
                  We collect, clean, and analyze data to develop AI models
                  tailored to your use case.
                </p>
              </div>

              {/* STEP 3 */}
              <div className="relative">
                <div className="absolute -left-10 sm:-left-12 -top-1 w-8 sm:w-10 h-8 sm:h-10 rounded-full border-2 border-[#6D30FB] bg-white flex justify-center items-center font-semibold text-[#6D30FB] text-sm sm:text-base">
                  3
                </div>
                <h3 className="font-bold text-lg sm:text-xl mb-2">
                  Optimization and Support
                </h3>
                <p className="text-[var(--text-secondary)] text-sm sm:text-base">
                  We continuously monitor the AI solution to ensure it delivers
                  consistent and accurate results.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}

export default WhyChoose;
