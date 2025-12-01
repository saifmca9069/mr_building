import { useState } from "react";
import factory from "../assets/factory.png";
import warehouses from "../assets/warehouses.png";
import sports from "../assets/sports-halls.png";
import aircraft from "../assets/aircraft-hangars.png";
import supermarket from "../assets/super-market.png";
import commercial from "../assets/comercial-buildings.png";
import highrise from "../assets/any-high-building.png";
import coldstorage from "../assets/cold-storages.png";

const applications = [
  { img: factory, title: "Factories", desc: "The great differentiator in business is when an organization steps out & creates value." },
  { img: warehouses, title: "Warehouses", desc: "Warehousing is the process of storing goods which are to be distributed later." },
  { img: sports, title: "Sports Halls", desc: "A large multipurpose sports hall (for badminton, volleyball, netball and football)." },
  { img: aircraft, title: "Aircraft Hangars", desc: "A hangar is a building or structure designed to hold aircraft or spacecraft." },
  { img: supermarket, title: "Super Markets", desc: "A self-service retail market selling foods and household merchandise." },
  { img: commercial, title: "Commercial Buildings", desc: "Spaces can be anything from offices and plants to medical centers and malls." },
  { img: highrise, title: "Any High-Rise Building", desc: "High rise apartments are considered to be safer in comparison to other types of housing." },
  { img: coldstorage, title: "Cold Storages", desc: "Cold storage primarily stores food items that are perishable under normal conditions." },
];

const PebApplications = () => {
  const [flipped, setFlipped] = useState({});

  const toggleFlip = (index) => {
    setFlipped((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold uppercase text-[#2d348a]">
            PEB Applications
          </h2>
          <p className="text-gray-700 font-semibold">
            Delivering what we promise and exceeding expectations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {applications.map((item, i) => (
            <div
              key={i}
              className="group [perspective:1000px] cursor-pointer"
              onClick={() => toggleFlip(i)} // Mobile Tap
            >
              <div
                className={`relative w-full h-72 transition-transform duration-700 [transform-style:preserve-3d] 
                  ${flipped[i] ? "[transform:rotateY(180deg)]" : ""} 
                  group-hover:[transform:rotateY(180deg)] 
                  hover:[transform:rotateY(180deg)]`}
              >
                
                {/* FRONT SIDE */}
                <div className="absolute inset-0 bg-[#ff9e019e] rounded-xl shadow-md p-6 text-center flex flex-col justify-center items-center [backface-visibility:hidden]">
                  <img src={item.img} alt={item.title} className="mx-auto h-16 mb-4" />
                  <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 rounded-xl shadow-md overflow-hidden [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm"
                  />
                  <div className="relative z-10 bg-[#2d348a]/80 w-full h-full flex flex-col justify-center items-center text-center p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">{item.title}</h3>
                    <p className="text-sm text-white">{item.desc}</p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-block px-6 py-2 bg-[#2d348a] text-white font-semibold rounded-md hover:bg-yellow-500 transition"
          >
            Explore More
          </a>
        </div>
      </div>
    </section>
  );
};

export default PebApplications;