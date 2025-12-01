import React from "react";
import { FactoryIcon, ShieldCheckIcon, TruckIcon } from 'lucide-react';

// Mock images to replace local paths from the HTML input
const MOCK_IMAGE_URLS = {
  mainImage: "https://placehold.co/600x400/2d358a/white?text=PEB+Factory+Building",
  warehouse: "https://placehold.co/400x250/1a237e/white?text=Prefabricated+Warehouse",
  industrialShed: "https://placehold.co/400x250/1a237e/white?text=Industrial+Shed",
  pebFactoryShed: "https://placehold.co/400x250/1a237e/white?text=PEB+Factory+Shed",
};

const PEBFactoryBuilding = () => {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans overflow-hidden">

      {/* Hero / Header Section */}
      <div className="relative py-20 lg:py-24 text-center">
        {/* Watermark Text - Faint background text */}
        {/* Adjusted watermark to fit the new title "PEB Factory Building" */}
        <div className="hidden md:flex flex-col items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none z-0">
          <h1 className="text-5xl md:text-6xl lg:text-[6.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 whitespace-nowrap">
            PEB Factory
          </h1>
          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 mt-2 lg:mt-6">
            Building
          </h1>
        </div>

        {/* Main Heading */}
        <div className="relative z-10 px-4 mt-2">
          {/* Based on the original HTML: PEB (black) Factory Building (blue) */}
          <div className="text-sm font-semibold text-gray-700 mb-2">PEB Factory Building</div>
          <h2 className="text-3xl md:text-5xl font-bold capitalize">
            <span className="text-black">PEB </span>
            <span className="text-[#1a237e]">Factory Building</span>
          </h2>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 pb-20 relative z-10">
        
        {/* Content Section: Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-4 items-start text-justify">
          
          {/* Left Text Column */}
          <div className="text-gray-700 leading-relaxed text-[15px] space-y-6">
            <p className="mb-4">
              <b className="font-semibold">MAK Building</b> is the leading 
              <strong><a href="https://www.makbuildings.com/blog/prefabricated-factory-shed-manufacturer-india/" target="_blank" className="text-[#1a237e] hover:text-blue-600 underline transition-colors"> prefabricated factory shed manufacturer</a></strong>, 
              providing robust building solutions for factory owners across India. Our factory sheds are finished with speed without compromising on any quality parameter. These not only serve the purpose of sheltering the interiors but also are a part of the factory’s streamlined process by housing the electrical and mechanical systems. We are experts at designing tailor-made buildings that adhere to International standards. Our team of architects, designers, and engineers are well qualified in their respective domains. They are equipped with top-grade machinery and equipment, and our production process is structured for high efficiency. We provide our prefabricated factory sheds globally. Our manufacturing sites in Dubai and India are huge enough to handle several projects simultaneously.
            </p>
          </div>

          {/* Right Image Column */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="border-4 border-white shadow-lg overflow-hidden w-full lg:w-11/12">
              <img
                src={MOCK_IMAGE_URLS.mainImage}
                alt="PEB Factory Building"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          
          {/* Full Width Bottom Text - Features */}
          <div className="lg:col-span-2 mt-8">
            <h4 className="text-xl font-bold text-black mb-4 flex items-center">
              <ShieldCheckIcon className="w-6 h-6 mr-2 text-[#1a237e]" />
              Features of Our Prefabricated Factory Shed
            </h4>
            
            <p className="text-gray-700 leading-relaxed text-[15px] mb-6">
              The key benefits of our prefabricated factory sheds are rugged design, economical solutions, low maintenance, high durability, and speedy construction. Our clients trust us with all stages of production, i.e., planning, creating the layout, preparing the foundation, design development, fabrication, delivery, and quality tests. We create a detailed design considering the material quality, area available, weather conditions, budget, and technical aspects like bay spacing, length, width, and height of the building and the service area required.
            </p>
            
            <p className="text-gray-700 leading-relaxed text-[15px] mb-6">
              Our prefabricated factory shed solutions are manufacturing plants, processing plants, wastewater treatment plants, maintenance centers, workshops, and warehouses. These are single-story with high roofs and large spans. We can also customize the factory sheds to include mezzanine floors, insulated panels, and special accessories.
            </p>
            
            <p className="text-gray-700 leading-relaxed text-[15px] mb-6">
              The primary material we use in a prefabricated factory shed is steel. It has an excellent array of properties, including corrosion resistance, load-bearing strength, resilience to mechanical failure, chemical resistance, and lightweight. Besides these remarkable features, it is recyclable. Our factory shed design is flexible due to the easy workability of steel. It can be disassembled to restructure the shed even after decades. The factory owners can reach our services for modification or redesigning their current factory shed.
            </p>

            <p className="text-gray-700 leading-relaxed text-[15px] mb-6">
              We have a large manufacturing unit spanning over a lakh of sq ft in Hapur, Uttar Pradesh. Once the fabrication process is accomplished, our transportation experts securely deliver. We apply special coatings and provisions for completely safe delivery. For assembly at the site, we provide detailed instructions for joining the components as per the drawing. We anticipate the time-consuming processes in the erection of the building. So we provide pre-punched holes and ensure it doesn’t require too much welding. Backed by high-speed, quality-controlled manufacturing, we accomplish the factory shed construction with pace and precision.
            </p>

            <h4 className="text-xl font-bold text-black mb-4 mt-8 flex items-center">
              <FactoryIcon className="w-6 h-6 mr-2 text-[#1a237e]" />
              Why Us?
            </h4>
            <p className="text-gray-700 leading-relaxed text-[15px]">
              For businesspersons looking to set up a new factory or modify an old one, <b className="font-semibold">MAK Building</b> is the 
              <strong><a href="https://www.makbuildings.com/blog/best-prefabricated-factory-shed-india/" target="_blank" className="text-[#1a237e] hover:text-blue-600 underline transition-colors"> best prefabricated factory shed manufacturer</a></strong> they can choose. Our factory sheds are designed to withstand extreme weather conditions, seismic forces, and wind for decades without showing signs of deterioration. These need minimal maintenance so that the factory workers can focus on the operations. We can provide custom solutions while meeting the high standards of local building codes.
            </p>
          </div>
        </div>

        {/* Product Cards Section */}
        {/* Adjusted to include 3 cards based on the new HTML input, styled using Tailwind */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          
          {/* Card 1: Prefabricated Warehouse */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <a href="peb-warehouse.html">
                <img
                  src={MOCK_IMAGE_URLS.warehouse}
                  alt="Prefabricated Warehouse"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="peb-warehouse.html" className="text-[#1a237e] hover:text-blue-600 transition-colors">
                Prefabricated Warehouse
              </a>
            </h3>
          </div>

          {/* Card 2: Industrial Shed */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <a href="industrial-sheds.html">
                <img
                  src={MOCK_IMAGE_URLS.industrialShed}
                  alt="Industrial Shed"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="industrial-sheds.html" className="text-[#1a237e] hover:text-blue-600 transition-colors">
                Industrial Shed
              </a>
            </h3>
          </div>

          {/* Card 3: PEB Factory Shed */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <a href="factory-sheds.html">
                <img
                  src={MOCK_IMAGE_URLS.pebFactoryShed}
                  alt="PEB Factory Shed"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="factory-sheds.html" className="text-[#1a237e] hover:text-blue-600 transition-colors">
                PEB Factory Shed
              </a>
            </h3>
          </div>

        </div>
      </div>
    </div>
  );
};

// Change the default export name to reflect the new component (optional, but cleaner)
export default PEBFactoryBuilding;