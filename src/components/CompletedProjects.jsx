import React from 'react';

const CompletedProjects = () => {
  // Maine data ko 'title' aur 'location' mein split kar diya hai
  // Taaki wo "Title ke sath Location" wala design ban sake.
  const projects = [
    { title: "Adept Power Pvt Ltd", location: "Pune", img: "https://www.makbuildings.com/img/projects-img/adept-power-pvt-ltd.jpeg" },
    { title: "Engineer Widgart Pvt Ltd", location: "", img: "https://www.makbuildings.com/img/projects-img/engineer-widgart-pvt-ltd.jpeg" },
    { title: "KC Creative Garments", location: "Pvt Ltd", img: "https://www.makbuildings.com/img/projects-img/kc-creative-garments-pvt-ltd.jpeg" },
    { title: "Krishan Enterprises", location: "", img: "https://www.makbuildings.com/img/projects-img/krishna-enterprises.jpeg" },
    { title: "P Square Solution", location: "Pvt Ltd", img: "https://www.makbuildings.com/img/projects-img/p-square-solution-pvt-ltd.jpeg" },
    { title: "SSE Infrastructure Ltd", location: "", img: "https://www.makbuildings.com/img/projects-img/sse-infrastructure-ltd.jpeg" },
    { title: "Pebazone Enterprise", location: "Guwahati", img: "https://www.makbuildings.com/img/projects-img/pebazone-enterprise-guwahati.jpeg" },
    { title: "GNEXT Buildcon PVT LTD", location: "Bhiwadi", img: "https://www.makbuildings.com/img/projects-img/gnext-buildcon-pvt-ltd-bhiwadi.jpeg" },
    { title: "MAK BUILDING SYSTEM", location: "Plant India", img: "https://www.makbuildings.com/img/projects-img/mak-building-system-plant-india.jpeg" },
    { title: "ARDEE INDUSTRY PVT LTD", location: "Tirupati", img: "https://www.makbuildings.com/img/projects-img/ardee-industry-pvt-ltd-tirupati.jpeg" },
    { title: "Reliance Industries", location: "Barabanki", img: "https://www.makbuildings.com/img/projects-img/reliance-industries-limited-barabanki.jpeg" },
    { title: "NORISYS TECHNOLOGIES", location: "Faridabad", img: "https://www.makbuildings.com/img/projects-img/norisys-technologies-limited-faridabad.jpeg" },
    { title: "PRIME CABLE PVT LTD", location: "Ghilot", img: "https://www.makbuildings.com/img/projects-img/prime-cable-private-limited-ghilot.jpeg" },
    { title: "LLOYED Energy Limited", location: "", img: "https://www.makbuildings.com/img/projects-img/lloyed-energy-limited.jpeg" },
    { title: "ADANI ENTERPRISE", location: "", img: "https://www.makbuildings.com/img/projects-img/adani-enterprise.jpeg" },
    { title: "MAX HOSPITAL", location: "Delhi", img: "https://www.makbuildings.com/img/projects-img/max-hospital-delhi.jpeg" },
    { title: "FLIPKART WAREHOUSE", location: "", img: "https://www.makbuildings.com/img/projects-img/flipkart-warehouse.jpeg" },
    { title: "RS STEEL INDIA", location: "Hapur", img: "https://www.makbuildings.com/img/projects-img/rs-steel-india-hapur.jpeg" },
  ];

  return (
    <section className="relative py-16 lg:py-24 bg-white mt-[150px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="text-orange-600 font-semibold tracking-wide uppercase mb-2">
            Projects
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Completed <span className="text-orange-600">Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item, index) => (
            <div 
              key={index} 
              // Border color dark blue similar to image provided
              className="group relative h-72 border-[4px] border-[#2c3e50] overflow-hidden bg-gray-100"
            >
              
              {/* 1. Image Layer (Zooms on Hover) */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transform transition-transform duration-700 ease-in-out group-hover:scale-110"
              />

              {/* 2. Red Gradient Overlay (Slides in from RIGHT) */}
              {/* translate-x-full means it is hidden on the right initially */}
              {/* group-hover:translate-x-0 brings it to center */}
              <div className="absolute inset-0 bg-gradient-to-l from-[#990000] via-[#cc0000cc] to-transparent/60 
                            translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out
                            flex flex-col items-center justify-center text-center p-4">
                
                {/* Text Container (Fades in slightly later for smooth effect) */}
                <div className="text-white transform translate-x-10 group-hover:translate-x-0 transition-transform duration-700 delay-100">
                   {/* Title */}
                  <h3 className="text-xl font-extrabold uppercase tracking-wider drop-shadow-md mb-1">
                    {item.title}
                  </h3>
                  
                  {/* Location (Only shows if location exists) */}
                  {item.location && (
                    <p className="text-sm font-medium tracking-wide text-gray-200 mt-1 uppercase border-t border-white/40 inline-block pt-1">
                      {item.location}
                    </p>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CompletedProjects;