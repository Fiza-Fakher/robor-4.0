import React, { useState } from 'react';
import { faq } from '../../constant/index';
import { FaPlus, FaMinus } from 'react-icons/fa';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <section className="flex flex-col lg:flex-row justify-around items-center py-20 mt-10 px-6">
        <img
          src="/home/faq.jpg"
          alt="FAQ"
          className="w-full lg:w-[510px] rounded-2xl mb-8 lg:mb-0"
        />

        <div className="max-w-2xl w-full">
          <h2 className="flex flex-col space-y-2 font-bold text-3xl sm:text-4xl mb-6">
            <span>Frequently Asked</span>
            <span>Any Questions?</span>
          </h2>

          <div className="space-y-4">
            {faq.map((item, index) => (
              <div
                key={index}
                className="bg-[var(--secondary)] rounded-2xl px-8 py-5 transition-all duration-300 cursor-pointer"
                onClick={() => toggle(index)}
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-lg sm:text-xl">
                    {item.question}
                  </h2>
                  <span className="text-[#6D30FB]">
                    {openIndex === index ? <FaMinus /> : <FaPlus />}
                  </span>
                </div>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-40 mt-3' : 'max-h-0'
                  }`}
                >
                  <p className="text-[var(--text-secondary)] text-base leading-relaxed">
                    {item.ans}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default FAQ;
