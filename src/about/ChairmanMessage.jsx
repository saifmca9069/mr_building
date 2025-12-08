import React from 'react';
import AboutMenu from '../components/AboutMenu';

const ChairmanMessage = () => {
  return (
    <section 
      className="relative py-16 lg:py-24 bg-cover bg-center bg-no-repeat mt-[50px]"
      style={{ backgroundImage: "url('https://www.makbuildings.com/img/bg-patern-2.jpg')" }}
    >
      {/* Optional Light Overlay to ensure text readability over the pattern */}
      <div className="absolute inset-0 bg-white/70"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Side: Text Content */}
          <div className="lg:w-7/12 w-full">
            {/* Subtitle */}
            <div className="mb-2">
              <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">
                Message
              </span>
            </div>
            
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 uppercase">
              Managing <span className="text-orange-600">Director's</span>
            </h2>

            {/* Name */}
            <div className="mb-6">
              <h3 className="text-2xl font-serif font-bold text-[#222121] tracking-wide border-l-4 border-orange-600 pl-4">
                "Mr. Wahid Choudhary"
              </h3>
            </div>

            {/* Paragraphs */}
            <div className="text-gray-700 leading-relaxed text-justify space-y-4 text-lg">
              <p>
                We at <b>MAK Building System</b> are driving excellence since 2011 by creating impeccable quality products to enhance our customer's experiences. We are achieving sustainable growth and are adding value to the PEB industry by producing remarkable products and solutions with the help of our technically sound experts and engineers.
              </p>
              <p>
                The consistent support and efforts of our team followed by the pioneering technology and innovative has made it possible for us to establish our brand - <b>MAK Steel Building Industry LLC</b> in Dubai in 2022. It led us to offer our customers with a spirit of:
              </p>
              
              {/* Motto Highlight */}
              <div className="mt-4 font-bold text-gray-900 text-xl italic bg-orange-100 inline-block px-4 py-2 rounded-r-full border-l-4 border-orange-600">
                “YOU WISH WE MAKE”
              </div>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="lg:w-5/12 w-full flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Decorative Border behind image */}
              <div className="absolute inset-0 border-[3px] border-orange-600 rounded-lg transform translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 hidden md:block"></div>
              
              {/* Image */}
              <img 
                // Using absolute path so you can see it working immediately
                src="https://www.makbuildings.com/img/mak-building-chairman.png" 
                alt="Mr. Wahid Choudhary" 
                className="relative z-10 w-full max-w-md lg:max-w-full rounded-lg shadow-xl object-cover bg-white"
              />
            </div>
          </div>

        </div>
      </div>
      <AboutMenu/>
    </section>
  );
};

export default ChairmanMessage;