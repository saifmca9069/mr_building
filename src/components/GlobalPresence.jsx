import React from 'react';
import AboutMenu from './AboutMenu';

const GlobalPresence = () => {
  // All countries/regions extracted from your HTML
  const countries = [
    "India", "Europe", "America", "Italy", "Libya",
    "Bangladesh", "Vietnam", "Indonesia", "Taiwan", "Somalia",
    "Malaysia", "Singapore", "Nepal", "Morocco", "Kigali",
    "South East Asia", "Africa", "Thailand", "Rwanda", "Spain",
    "Qatar", "Colombia", "Iran", "Sri Lanka", "Bhutan",
    "Algeria", "Jordan", "Djibouti", "Mauritius", "South Africa",
    "Lebanon", "Kuwait", "Nigeria", "Kenya", "Ghana",
    "Egypt", "Tanzania", "Bahrain", "Senegal", "Ethiopia",
    "Uganda", "South Sudan", "Abu Dhabi", "Yemen", "Syria",
    "Dubai", "Sharjah", "Umm Al Qaiwain", "Fujairah", "Ajman",
    "Central African Rep.", "Ras Al Khaimah", "Saudi Arabia", "Israel", "Oman",
    "Iraq", "United Arab Emirates"
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 uppercase tracking-tight">
            Supplying to More <span className="text-orange-600">Than 40 Countries</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Countries Grid */}
        {/* Mobile: 2 cols, Tablet: 3 cols, Desktop: 6 cols */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-3 gap-x-4 mb-16 text-sm md:text-base">
          {countries.map((country, index) => (
            <div 
              key={index} 
              className="flex items-center text-gray-700 hover:text-orange-600 transition-colors duration-200 cursor-default group"
            >
              {/* Custom Bullet Point */}
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2 group-hover:bg-orange-600 transition-colors"></span>
              <span className="font-medium">{country}</span>
            </div>
          ))}
        </div>

        {/* Globe Map Image */}
        <div className="w-full flex justify-center">
          <div className="relative max-w-4xl w-full">
            {/* Optional Glow/Shadow behind map */}
            <div className="absolute inset-0 bg-blue-100 opacity-20 blur-3xl rounded-full"></div>
            
            <img 
              // Assuming this is the correct path based on your previous messages
              src="https://www.makbuildings.com/img/Globe-map.png" 
              alt="Global Supply Map" 
              className="relative z-10 w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>

      </div>
      <AboutMenu/>
    </section>
  );
};

export default GlobalPresence;