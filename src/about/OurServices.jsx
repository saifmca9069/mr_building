import React from "react";

// Import all images from src/assets folder
import landSurvey from "../assets/land-survey.jpg";
import designBuild from "../assets/design-build.jpg";
import fabrication from "../assets/fabrication-services.jpg";
import architecture from "../assets/articture-services.jpg";
import projectConcept from "../assets/project-conceptualization.jpg";
import interiorExterior from "../assets/interior-exterior.jpg";
import generalContracting from "../assets/general-contracting.jpg";
import postConstruction from "../assets/post-construction.jpg";
import predictive from "../assets/predictive.jpg";
import environmentHealth from "../assets/environment-health.jpg";
import ContactInfo from "../Homecontent/ContactInfo";

import AboutMenu from "../components/AboutMenu";

// Services data array
const services = [
  {
    title: "Land Acquisition Consulting & Land Records Availment Services",
    image: landSurvey,
    description:
      "Title Search and Title Certificate Land Legal Clearance Services Tenancy Clearance Other Government Clearances Court Matters Land Acquisition Documentation with proper identification proofs & Precautions & Execution Land Valuation & Adjudication & payment Stamp Duty Registration Pre-Post Registration Services.",
  },
  {
    title: "Designed / Build",
    image: designBuild,
    description:
      "Our experience in determining the client’s needs and budget make us the ideal choice for project developers. Our design build team is exceptional at creating innovative spaces for commercial, industrial and multifamily residential spaces.",
  },
  {
    title: "Fabrication Services",
    image: fabrication,
    description:
      "Shed Fabrication, MS Fabrication, SS Fabrication, Industrial Tank, Conveyers, Railing, Sliding Doors, Warehouses.",
  },
  {
    title: "Architecture Services",
    image: architecture,
    description:
      "Urban Design and Master Planning, Landscape Architecture, Retail Design and Consultancy Services, Interior Design, Structural Design.",
  },
  {
    title: "Project Conceptualization",
    image: projectConcept,
    description:
      "Location Analysis, Market Assessment, Project Concept Plan, Optimum Use Mix, Approval, Financial Structuring.",
  },
  {
    title: "Interior & Exterior Finishes",
    image: interiorExterior,
    description:
      "The finishing touches on renovation, remodeling, or restoration projects can make or break the final design. Our team ensures your finishes look and work perfectly for years to come.",
  },
  {
    title: "General Contracting",
    image: generalContracting,
    description:
      "We have in-house teams and procurement options to support both large and small-scale general contracting projects, maintaining quality and timelines.",
  },
  {
    title: "Post Construction",
    image: postConstruction,
    description:
      "Plant Operations, Asset Maintenance, Specialist Service and Maintenance, De-bottlenecking, and Performance Improvement.",
  },
  {
    title: "Preview of Predictive Feasibility Reports",
    image: predictive,
    description:
      "Review of Detail Engineering Design Specification, Cost Effectiveness, Tender Document Analysis, Bid Review, and Project Infrastructure Orientation.",
  },
  {
    title: "Environmental Health and Safety Services",
    image: environmentHealth,
    description:
      "Environmental Management Systems, Policy and Program Development, Compliance Assurance, Sustainability, and Climate Change Consulting.",
  },
];

// Main Component
export default function OurServices() {
  return (
    <section className="py-16" style={{ backgroundColor: "#2e3689" }}>
      {/* Section Header */}
      <div className=" py-8 px-4">
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-6xl md:text-8xl font-bold text-gray-700 text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none">
            Our Services
          </h2>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="hidden md:block flex-1 h-px bg-gray-400"></div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-4 md:px-8 text-center">
              OUR SERVICES
            </h1>
            <div className="hidden md:block flex-1 h-px bg-gray-400"></div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="container mx-auto px-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-md mb-8 md:mb-10 p-4 md:p-6 lg:p-8 gap-4 md:gap-8"
          >
            {/* Image */}
            <div className="md:w-1/3 w-full flex-shrink-0">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>

            {/* Content */}
            <div className="md:w-2/3 w-full">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-3 md:mb-4">
                {service.title}
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
         <AboutMenu/>
      <ContactInfo/>
    </section>
  );
}


