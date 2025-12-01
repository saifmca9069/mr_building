import React from "react";

const PrefabricatedWithMezzanine = () => {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans overflow-hidden">
      {/* Background Geometric decoration (Optional - to mimic the bottom left shape) */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-tr from-gray-200 via-transparent to-transparent opacity-50 pointer-events-none" />

      {/* Hero / Header Section */}
      <div className="relative py-20 lg:py-24 text-center">
        {/* Watermark Text - Faint background text */}
        <div className="hidden md:flex flex-col items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none z-0">
          <h1 className="text-3xl md:text-5xl lg:text-[4.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 whitespace-nowrap">
            Pre Fabricated Structure with
          </h1>
          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 mt-2 lg:mt-6">
            Mezzanine
          </h1>
        </div>

        {/* Main Heading */}
        <div className="relative z-10 px-4 mt-2">
          <h2 className="text-3xl md:text-5xl font-bold capitalize">
            <span className="text-black">Pre Fabricated </span>
            <span className="text-[#1a237e]">Structure with Mezzanine</span>
          </h2>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 pb-20 relative z-10">
        
        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-4 items-start text-justify">
          {/* Left Text Column */}
          <div className="text-gray-700 leading-relaxed text-[15px] space-y-6">
            <p>
              Our experts in MAK Building System have the training and experience
              to help you find the right type of mezzanine system for your
              facility. No matter what the specific measurements of your facility,
              a mezzanine system will transform your space into a more useful area,
              so you can have peace of mind that you are making the most out of
              your valuable space.
            </p>

            <p>
              Transform unused overhead areas into profitable space using our
              engineered mezzanine systems. Mezzanines are upper level raised
              storage platforms. You can add them to a warehouse or any large
              building with high ceilings.
            </p>

            <p>
              MAK Building System will work with you to determine the best
              flooring for your given storage needs. Resin decks are becoming more
              and more popular because of their hardness, smoothness, and
              firmness. You can raise the mezzanine floors to 8, 9, or 10 feet in
              the air, but just about any level is possible.
            </p>
          </div>

          {/* Right Image Column */}
          <div className="relative">
            <div className="border-4 border-white shadow-lg overflow-hidden">
              <img
                src="https://www.makbuildings.com/img/mazzine-building-1.jpg"
                alt="Mezzanine System Interior"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          
          {/* Full Width Bottom Text */}
          <div className="lg:col-span-2 text-gray-700 leading-relaxed text-[15px]">
            <p>
              We recommend that you allow 7 feet above the prefabricated mezzanine
              floors for walking. Your city may have a code for the mezzanine
              height requirements. Often smaller prefabricated mezzanines have only
              one set of stairs, but two or more stairways may be required or
              helpful. Additional columns may provide you with a more economical
              approach. We will plan this with you to come up with a solution that
              works for you.
            </p>
          </div>
        </div>

        {/* Product Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          
          {/* Card 1 */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <img
                src="https://www.makbuildings.com/img/prod-img/pre-enginered-structure.jpg"
                alt="Pre Engineered Structure"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="/product/Pre_engineered_structure" className="text-[#1a237e] hover:text-blue-600 transition-colors">
                Pre Engineered Structure
              </a>
            </h3>
          </div>

          {/* Card 2 */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <img
                src="https://www.makbuildings.com/img/prod-img/prefabricated-industrial-shed.jpg"
                alt="Prefabricated Industrial Shed"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="/product/Prefabricated_industrial_shed" className="text-[#1a237e] hover:text-blue-600 transition-colors">
                Prefabricated Industrial Shed
              </a>
            </h3>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrefabricatedWithMezzanine;