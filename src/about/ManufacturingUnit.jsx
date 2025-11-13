import React from "react";
import dealerMap from "../assets/dealer-map.png";
import mapIcon from "../assets/map-1.png";
import ContactInfo from "../Homecontent/ContactInfo";

import AboutMenu from "../components/AboutMenu";

export default function ManufacturingUnits() {
  const units = [
    {
      country: "India",
      facility: "Manufacturing Facility",
      name: "UNIT 1",
      address:
        "F-363, Phase-1, UPSIDC, MG Road, Hapur (Ghaziabad) 201015 (U.P) India",
    },
    {
      country: "India",
      facility: "Manufacturing Facility",
      name: "UNIT 2",
      address: "K.N. 634/635, Village-Piplehda, Canal Road , Hapur (U.P) India",
    },
    {
      country: "Dubai",
      facility: "Office",
      name: "UNIT 1",
      address: "507-20, Mai Tower, Al Nahda, Dubai-UAE",
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Title */}
        <div className="relative mb-12 sm:mb-16 md:mb-20">
          {/* Watermark background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-bold text-gray-200 opacity-20 tracking-wider select-none">
              Manufacturing
            </h2>
          </div>

          {/* Main heading with lines */}
          <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-6 md:gap-8">
            <div className="flex-1 h-px bg-gray-300 hidden sm:block"></div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold whitespace-nowrap">
              <span className="text-gray-900">MANUFACTURING </span>
              <span className="text-blue-600">UNITS</span>
            </h1>
            <div className="flex-1 h-px bg-gray-300 hidden sm:block"></div>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-7xl mx-auto text-gray-700 text-base sm:text-lg leading-relaxed border-b pb-8 sm:pb-12 md:pb-16">
          <p className="mb-4">
            We have established ourselves as one of the reputed names in
            manufacturing and exporting PEB Building, Pre Engineered Buildings,
            Turnkey Project Solution, PEB with Civil Work, Mezzanine Buildings
            and more.
          </p>
          <p className="mb-4">
            These buildings are widely used in various industrial projects owing
            to their qualities of sturdy construction, resistance to corrosion &
            abrasion and low maintenance.
          </p>
          <p>
            These are produced as per industry norms, considering seismic zone,
            wind load, dead load, and others. MR Building System is a turnkey
            solution provider for PEB structures working end-to-end from design,
            fabrication, production, and installation.
          </p>
        </div>

        {/* Unit Network Title */}
        <div className="text-center mt-16 sm:mt-20 md:mt-28 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            MANUFACTURING <span className="text-blue-600">UNIT NETWORK</span>
          </h2>
        </div>

        {/* Network Section */}
        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12">
          {/* Left Map */}
          <div className="w-full lg:w-7/12">
            <img
              src={dealerMap}
              alt="Manufacturing Map"
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>

          {/* Right Units */}
          <div className="w-full lg:w-5/12 grid gap-6 sm:gap-8">
            {units.map((unit, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 p-4 sm:p-6 rounded-lg shadow hover:shadow-lg transition-all"
              >
                {/* Country & Facility */}
                <p className="font-semibold text-gray-900 mb-1">
                  {unit.country}{" "}
                  <span className="text-blue-600">{unit.facility}</span>
                </p>

                {/* Unit Name with Icon */}
                <div className="flex items-center mb-2 sm:mb-3">
                  <img
                    src={mapIcon}
                    alt="Map Icon"
                    className="w-5 h-5 sm:w-6 sm:h-6 mr-2"
                  />
                  <p className="font-semibold text-sm sm:text-base">
                    {unit.name}
                  </p>
                </div>

                {/* Address */}
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {unit.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
           <AboutMenu/>
      <ContactInfo/>
    </section>
  );
}
