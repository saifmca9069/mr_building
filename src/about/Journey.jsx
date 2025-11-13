import React from "react";
import journeyImg from "../assets/journey-1.jpg";
import bgPattern from "../assets/bg-patern-2.jpg";

const JourneySection = () => {
  return (
    <section
      className="rs-about relative py-20 md:py-24 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgPattern})`, backgroundSize: "cover" }}
    >
      <div className="container mx-auto px-4">
        {/* Top Heading */}
        <div className="text-center mb-12">
          <p className="text-[#2d358a] font-semibold text-lg tracking-wide">
            MR Building System Journey
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            MR Building System <span className="text-[#2d358a]">Journey</span>
          </h2>
          <h3 className="text-base md:text-lg font-medium text-gray-700">
            WE NOT ONLY CONSTRUCT, WE DESIGN IT.
          </h3>
          <div className="w-20 h-1 bg-[#c9a33f] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Content Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Text */}
          <div>
            <p className="text-gray-700 leading-relaxed mb-6 text-justify">
              We conceptualized ourselves since 2004. Our company (MR Building
              System) is an ISO 9001:2015 CERTIFIED COMPANY. Our prime motto is
              to retain a maximum of our patrons' satisfaction from our ends.
              With great transparency in our services abreast with a candid way
              of service deliverance, we have become so trustworthy and
              praiseworthy that we have won the trust and hearts of our esteemed
              customers while assisting them with a broader collection of
              cost-viable services.
            </p>
            <p className="text-gray-700 leading-relaxed text-justify">
              Leveraging years of experience and backed with prominent knowledge
              of Pre-Engineering Building, we are pioneers in the domain,
              catering to people’s needs while fully clearing their doubts. Our
              foundation comprises top-notch, quality-driven service providers.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={journeyImg}
              alt="Journey"
              className="rounded-lg shadow-md w-full max-w-md md:max-w-lg"
            />
          </div>
        </div>

        {/* Bottom Paragraph */}
        <div className="mt-10 md:mt-14 text-gray-700 leading-relaxed text-justify">
          <p>
            Following this, one must note that we comprise a skilled team of
            Manufacturers, Importers, Exporters, Distributors, Traders,
            Wholesalers, and Suppliers. MR Building System offers the assurance
            of being a reputed home-grown Indian company with an excellent track
            record, strong financial background, and a nationwide network of
            distributors and builders — assuring professional local support and
            consistent quality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
