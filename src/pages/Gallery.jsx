// src/pages/Gallery.jsx
import React from "react";

// Import images individually as JPG
import m1 from "../assets/m-1.jpg";
import m2 from "../assets/m-2.jpg";
import m3 from "../assets/m-3.jpg";
import m4 from "../assets/m-4.jpg";
import m5 from "../assets/m-5.jpg";
import m6 from "../assets/m-6.jpg";
import m7 from "../assets/m-7.jpg";
import m8 from "../assets/m-8.jpg";
import m10 from "../assets/m-10.jpg";
import m11 from "../assets/m-11.jpg";
import m12 from "../assets/m-12.jpg";
import m13 from "../assets/m-13.jpg";
import m14 from "../assets/m-14.jpg";
import m15 from "../assets/m-15.jpg";
import m16 from "../assets/m-16.jpg";
import m17 from "../assets/m-17.jpg";
import m18 from "../assets/m-18.jpg";
import m19 from "../assets/m-19.jpg";
import m20 from "../assets/m-20.jpg";
import m21 from "../assets/m-21.jpg";
import m22 from "../assets/m-22.jpg";
import m23 from "../assets/m-23.jpg";
import m24 from "../assets/m-24.jpg";
import m25 from "../assets/m-25.jpg";
import m26 from "../assets/m-26.jpg";
import m27 from "../assets/m-27.jpg";
import m28 from "../assets/m-28.jpg";
import m29 from "../assets/m-29.jpg";
import m30 from "../assets/m-30.jpg";
import m31 from "../assets/m-31.jpg";

import AboutMenu from "../components/AboutMenu";
import ContactInfo from "../Homecontent/ContactInfo";

// Put all imports in an array
const images = [
  m29, m30, m31, m1, m2, m3, m4, m5, m6, m7, m8,
  m10, m11, m12, m13, m14, m15, m16, m17, m18, m19,
  m20, m21, m22, m23, m24, m25, m26, m27, m28,
];

export default function Gallery() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2d358a]">Gallery</h2>
        <div className="w-20 h-1 bg-[#2d358a] mx-auto mt-2"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, i) => (
          <div key={i} className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={src}
              alt={`Gallery ${i + 1}`}
              className="w-full h-64 object-cover"
            />
          </div>
        ))}
      </div>

      <AboutMenu />
      <ContactInfo />
    </div>
  );
}
