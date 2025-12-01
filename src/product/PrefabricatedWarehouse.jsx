import React from "react";
import { FactoryIcon, HardHatIcon, WarehouseIcon } from 'lucide-react';

// Mock images to replace local paths from the HTML input
const MOCK_IMAGE_URLS = {
  mainImage: "https://placehold.co/600x400/2d358a/white?text=Prefabricated+Warehouse", // warehouse.jpg
  pebFactoryBuilding: "https://placehold.co/400x250/1a237e/white?text=PEB+Factory+Building",
  industrialShed: "https://placehold.co/400x250/1a237e/white?text=Industrial+Shed",
  pebFactoryShed: "https://placehold.co/400x250/1a237e/white?text=PEB+Factory+Shed",
  tollPlaza: "https://placehold.co/400x250/1a237e/white?text=Toll+Plaza+Shed",
};

const PrefabricatedWarehouse = () => {
  return (
    <div className="relative min-h-screen bg-gray-50 font-sans overflow-hidden">

      {/* Hero / Header Section */}
      <div className="relative py-20 lg:py-24 text-center">
        {/* Watermark Text - Faint background text */}
        {/* Adjusted watermark to fit the new title "Prefabricated Warehouse Manufacturer" */}
        <div className="hidden md:flex flex-col items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none z-0">
          <h1 className="text-5xl md:text-6xl lg:text-[6.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 whitespace-nowrap">
            Prefabricated
          </h1>
          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-gray-100 uppercase tracking-widest leading-none opacity-100 mt-2 lg:mt-6">
            Warehouse
          </h1>
        </div>

        {/* Main Heading */}
        <div className="relative z-10 px-4 mt-2">
          {/* Based on the original HTML: Prefabricated Warehouse (black) Manufacturer (blue) */}
          <div className="text-sm font-semibold text-gray-700 mb-2">Prefabricated Warehouse</div>
          <h1 className="text-3xl md:text-5xl font-bold capitalize">
            <span className="text-black">Prefabricated Warehouse </span>
            <span className="text-[#2d358a]">Manufacturer</span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 pb-20 relative z-10">
        
        {/* Content Section: Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-4 items-start text-justify">
          
          {/* Left Text Column (Initial Paragraph) */}
          <div className="text-gray-700 leading-relaxed text-[15px] space-y-6">
            <p className="mb-4">
              PEB warehouses are characterized by their fast and precise construction. At MAK Building, we are the best <a href="https://www.makbuildings.com/blog/warehouse-india/" target="_blank" className="text-[#2d358a] hover:text-blue-600 underline font-semibold transition-colors">PEB warehouse manufacturers</a> offering robust warehousing solutions to our clients. We have built an excellent infrastructure with up-to-date equipment, sophisticated machines, software, and a streamlined process for executing our prefabricated warehouse building projects perfectly. Using steel, we fabricate the warehouse in a large and clear span so that the building is spacious enough to accommodate the inventory and aid efficient logistic management. We are an ISO 9001:2015 certified warehouse construction company with a strong global presence. MAK Building has Prefab Warehouse manufacturing units in India and Dubai, which span over 1.2 Lakh sq ft and 54 thousand sq ft respectively. We adhere to the highest standards of quality, safety, and sustainability and strictly follow ethical business practices.
            </p>
          </div>

          {/* Right Image Column */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="border-4 border-white shadow-lg overflow-hidden w-full lg:w-11/12">
              <img
                src={MOCK_IMAGE_URLS.mainImage}
                alt="Prefab Warehouse Banner"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          
          {/* Full Width Middle Text - Features Heading */}
          <div className="lg:col-span-2 mt-4">
            <h2 className="text-xl font-bold text-black mb-4 flex items-center">
              <WarehouseIcon className="w-6 h-6 mr-2 text-[#2d358a]" />
              Features of Prefab Warehouses by MAK Building
            </h2>
          </div>

          {/* Full Width Bottom Text - Detailed Feature Paragraphs */}
          <div className="lg:col-span-2 text-gray-700 leading-relaxed text-[15px] space-y-6">
            <p className="mt-0">
              <b className="font-semibold">MAK Building</b> fabricates and provides warehouse construction services for storing finished goods, and raw materials for the efficient supply line of businesses. Our Prefab warehouse production begins after the drawing of the blueprint has been finalized. The fabrication takes place under the supervision of skilled engineers. Depending on the client’s requirement, we can design a warehouse with a clear span or multi-span. It consists of the primary frame, which is supported by secondary frames, and the structure is enclosed by a roof and walls. With the simultaneous fabrication of steel components, the construction is speedy and quality-controlled.
            </p>
            
            <p>
              We source high-strength steel with great resistance properties. Being lightweight, steel allows for making warehouse structures with wide spans with minimal columns for support. Its fabrication is easy and fast, owing to our cutting-edge machines. Our Prefabricated warehouse building is thermally stable as we provide robust insulation in the roof. One of the key advantages of our warehouse is that it can accommodate future changes when the business grows. By modifying the structure, businesses can get a more efficient design that would earn them a huge return on investment.
            </p>
            
            <p>
              The quick construction of Prefab warehouse allows the businesses to begin their operations early and get an edge over the competitors. If required, we can build mezzanine floors for additional space or design the ceiling to install cranes and rails. For its design flexibility, scope of expansion, sustainability, and longevity, our warehouse solutions are widely preferred by businesses across domains. It secures the sensitive and highly-priced stock of goods before they are distributed or sold.
            </p>

            <h2 className="text-xl font-bold text-black mb-4 mt-8 flex items-center">
              <HardHatIcon className="w-6 h-6 mr-2 text-[#2d358a]" />
              MAK Building - PEB Warehouse Construction Company
            </h2>
            <p className="mb-0">
              We at <b className="font-semibold">MAK Building</b> are reliable <b>PEB warehouse construction company</b> catering to diverse clients for efficient warehousing of their goods and raw materials. Our quality standards are impeccable, and we can customize them according to the specific demands of our clients. Prioritizing quality and longevity, we build structures that can withstand the extreme challenges of wind, rain, heat, earthquakes, and cyclones. Our support team understands and consults with clients before we begin designing of warehouse so that there is transparent and comprehensive communication. By maintaining high-quality standards and delivering quick results, we surpass our clients’ expectations. Choose <b className="font-semibold">MAK Building</b> in case your business requires a prefabricated warehouse building.
            </p>
          </div>
        </div>

        {/* Product Cards Section */}
        {/* Adjusted to include 4 cards based on the new HTML input */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-6xl mx-auto">
          
          {/* Card 1: PEB Factory Building */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <a href="peb-factory-building.html">
                <img
                  src={MOCK_IMAGE_URLS.pebFactoryBuilding}
                  alt="PEB Factory Building"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="peb-factory-building.html" className="text-[#2d358a] hover:text-blue-600 transition-colors">
                PEB Factory Building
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
              <a href="industrial-sheds.html" className="text-[#2d358a] hover:text-blue-600 transition-colors">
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
              <a href="factory-sheds.html" className="text-[#2d358a] hover:text-blue-600 transition-colors">
                PEB Factory Shed
              </a>
            </h3>
          </div>

          {/* Card 4: Toll Plaza Shed */}
          <div className="group bg-white rounded-sm shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] p-5 transition-transform hover:-translate-y-1">
            <div className="overflow-hidden mb-4 border border-gray-100">
              <a href="toll-plaza-shed.html">
                <img
                  src={MOCK_IMAGE_URLS.tollPlaza}
                  alt="Toll Plaza Shed"
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
            <h3 className="text-center text-lg font-medium">
              <a href="toll-plaza-shed.html" className="text-[#2d358a] hover:text-blue-600 transition-colors">
                Toll Plaza Shed
              </a>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrefabricatedWarehouse;