import React from "react";

// ✅ Import all client images
import c1 from "../assets/1.jpg";
import c2 from "../assets/2.jpg";
import c3 from "../assets/3.jpg";
import c4 from "../assets/4.jpg";
import c5 from "../assets/5.jpg";
import c6 from "../assets/c1.png";
import c7 from "../assets/c2.png";
import c8 from "../assets/c3.png";
import c9 from "../assets/c4.png";
import c10 from "../assets/c5.png";
import c11 from "../assets/c6.png";
import c12 from "../assets/c7.png";
import c13 from "../assets/c8.png";
import c14 from "../assets/c9.png";
import c15 from "../assets/c10.png";
import c16 from "../assets/c11.png";
import c17 from "../assets/c12.png";
import c18 from "../assets/c13.png";
import c19 from "../assets/c14.png";
import c20 from "../assets/c15.png";
import c21 from "../assets/c16.png";
import c22 from "../assets/c17.png";
import c23 from "../assets/c18.png";
import c24 from "../assets/c19.png";
import c25 from "../assets/cli_9.png";

// ✅ Organize them same as your screenshot structure (5 columns per row)
const clients = [
  [c1, c2, c3, c4, c5],
  [c6, c7, c8, c9, c10],
  [c11, c12, c13, c14, c15],
  [c16, c17, c18, c19, c20],
  [c21, c22, c23, c24, c25],
];

const ValuedClients = () => {
  return (
    <div className="bg-white py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4">

          {/* Section Title */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            Our <span className="text-[#2e3689]">Clients</span>
          </h2>
        </div>
        {/* Clients Grid - No borders between items, just grid layout */}
        <div className="space-y-0">
          {clients.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {row.map((img, index) => (
                <div
                  key={index}
                  className="border border-gray-200 p-6 sm:p-8 md:p-10 flex items-center justify-center bg-white hover:shadow-md transition-shadow duration-300"
                  style={{ 
                    minHeight: '180px',
                    borderRight: (index === row.length - 1 && window.innerWidth >= 1024) ? '1px solid #e5e7eb' : undefined,
                    borderBottom: rowIndex === clients.length - 1 ? '1px solid #e5e7eb' : undefined
                  }}
                >
                  <img
                    src={img}
                    alt={`client-${rowIndex * 5 + index + 1}`}
                    className="max-w-full max-h-32 object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ValuedClients;