import React from "react";
import { CheckCircle } from "lucide-react"; // I will use lucide-react for the checkmark icon

const TollPlazaShed = () => {
  // Component for a list item with a checkmark icon
  const FeatureListItem = ({ title, children }) => (
    <div className="flex items-start space-x-3">
      {/* Custom Blue Checkmark Icon to match the screenshot's visual bullet point */}
      <CheckCircle className="flex-shrink-0 w-6 h-6 text-[#2d358a] mt-1" fill="#2d358a" color="white" />
      <p className="text-gray-700 text-left">
        {/* The title is the bolded part */}
        <span className="font-bold text-black">{title} :</span> {children}
      </p>
    </div>
  );

  // Component for a product card
  const ProductCard = ({ href, imgSrc, altText, title }) => (
    <div className="bg-white rounded shadow-lg transition-shadow duration-300 hover:shadow-xl overflow-hidden p-4">
      <a href={href} className="block">
        <img
          src={imgSrc}
          className="rounded mb-4 w-full h-auto object-cover"
          alt={altText}
        />
      </a>
      <h3 className="text-center text-lg font-semibold text-gray-800 hover:text-[#2d358a]">
        <a href={href}>{title}</a>
      </h3>
    </div>
  );

  return (
    <div
      id="rs-services"
      // Removed the background image style to match the white/light grey background of the screenshot
      className="py-12 md:py-20 bg-white" 
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Title Section */}
        <div className="text-center mb-10 md:mb-16">
          {/* Title is usually grey or a lighter text */}
          <div className="text-xl font-semibold text-gray-500">Toll Plaza Shed</div> 

          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            <span className="text-black">Toll Plaza </span>
            {/* Using the specific blue from the screenshot's design */}
            <span className="text-[#2d358a]">Shed</span> 
          </h2>
        </div>

        {/* Content Section - Text and Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
          
          {/* Left Column: Main Text & First Feature */}
          <div className="order-2 md:order-1">
            <p className="text-gray-700 leading-relaxed mb-6 text-left">
              <span className="font-bold">Toll plaza shed</span> is a very important construction that is
              necessary for highways since it creates segregation on the path.
              The shed provides various help to the people travelling on the
              highway. It not only works for the travellers but also for the
              workers since it provides shed for them in adverse condition.
            </p>

            <h4 className="text-xl font-semibold mb-6 text-left text-gray-800">
              Some Of The Features TOLL PLAZA BOOTH Should Have Are:
            </h4>

            {/* First Feature Item (STABILITY) - Put here to align with the image top */}
            <FeatureListItem title="STABILITY">
              Toll plaza shed is an extension that provides stability to the toll
              booth since it can get through any kind of hazards or accidents.
              The shed acts as a shield that adds strength to the toll plaza.
            </FeatureListItem>
          </div>

          {/* Right Column: Image */}
          <div className="order-1 md:order-2">
            <img
              // Note: I'll use a placeholder image source since I don't have access to your local files. 
              // You should use the actual path: /img/toll-shed-1.jpg
              src="/img/toll-shed-1.jpg" // Placeholder for your image
              alt="Toll plaza shed"
              className="rounded shadow-lg w-full h-auto object-cover"
              // Adjust margin top to vertically align better with the text
            />
          </div>
        </div>
        
        {/* Remaining Feature List Items - Spanning Both Columns */}
        <div className="mb-16 space-y-6">
          <FeatureListItem title="COST EFFECTIVE">
            It is a cost-effective construction due to its sustainable construction method.
            The shed has its construction that can be deconstructed piece by piece that
            reduces the damage on the outer environment.
          </FeatureListItem>

          <FeatureListItem title="PROTECTION">
            The toll plaza shed provides protection to the workers and the vendors near it from
            the heavy-duty vehicles and the weather variations like rain or sunlight, etc.
            The extension acts as a shade from the hazards that can take place near the plaza or the highway.
          </FeatureListItem>

          <FeatureListItem title="TEMPERATURE">
            The highways generally do not have that much of greenery because of open broad roads
            that increase the temperature of the highways. The Toll plaza shed acts as a barrier
            between the direct sunlight and humid temperature during summers and from rain, hail
            and snow during winters.
          </FeatureListItem>

          <FeatureListItem title="AESTHETIC APPEAL">
            The toll plaza shed adds appeal to the highway due the various construction shapes be it
            Canopy, flat, bird wing-shaped, etc. These shapes make the toll a centre of attraction
            for the travelers and the people working on the highway. This also generates avenue,
            since high aesthetic value creates more room for construction nearby.
          </FeatureListItem>

          <FeatureListItem title="The Toll plaza shed">
            is an important construction on the highway since it acts as abarrier in every way, be
            it weather-related, or any physical hazard. The shed is an essential resting point for
            travelers due to its canopy or flat shaped structure that creates an extension for the
            construction of washrooms, feeding rooms for people travelling on the highway. MAK Building
            System Pvt. Ltd is an infrastructure firm which builds best Toll Plaza Sheds.
          </FeatureListItem>
        </div>

        {/* Product Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard
            href="peb-factory-building.html"
            imgSrc="/img/prod-img/peb-factory-building.jpg"
            altText="PEB Factory Building"
            title="PEB Factory Building"
          />

          <ProductCard
            href="peb-warehouse.html"
            imgSrc="/img/prod-img/prefabricated-warehouse.jpg"
            altText="Prefabricated Warehouse"
            title="Prefabricated Warehouse"
          />

          <ProductCard
            href="industrial-sheds.html"
            imgSrc="/img/prod-img/industrial-shed.jpg"
            altText="Industrial Shed"
            title="Industrial Shed"
          />

          <ProductCard
            href="factory-sheds.html"
            imgSrc="/img/prod-img/peb-factory-shed.jpg"
            altText="PEB Factory Shed"
            title="PEB Factory Shed"
          />
        </div>
      </div>
    </div>
  );
};

export default TollPlazaShed;