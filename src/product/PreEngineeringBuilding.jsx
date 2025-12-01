import React from 'react';
// Assuming you have access to a checkmark icon library like 'lucide-react' 
// for the styled bullet points, similar to the previous request.
import { CheckCircle } from 'lucide-react'; 

const SteelStructureBuilding = () => {
  // Component for a list item with a checkmark icon, matching the style from the previous request
  const AdvantageListItem = ({ title, children }) => (
    <li className="flex items-start space-x-3 text-left">
      {/* Custom Blue Checkmark Icon */}
      <CheckCircle className="flex-shrink-0 w-5 h-5 text-[#2d358a] mt-1" fill="#2d358a" color="white" />
      <p className="text-gray-700">
        {/* The title is the bolded part */}
        <span className="font-bold text-black">{title} :</span> {children}
      </p>
    </li>
  );

  // Component for a product card
  const ProductCard = ({ href, imgSrc, altText, title }) => (
    <div className="bg-white rounded shadow-lg transition-shadow duration-300 hover:shadow-xl overflow-hidden">
      <div className="p-2"> {/* Added padding around the image for separation */}
        <a href={href} className="block">
          {/* Note: In your HTML, the class name for the image part is 'image-part-2', 
              but for styling purposes, we just focus on making the image look good. */}
          <img
            src={imgSrc}
            className="rounded w-full h-48 object-cover mb-4" // Fixed height for visual consistency
            alt={altText}
          />
        </a>
      </div>
      <div className="content-part text-center p-4 pt-0">
        <h3 className="text-lg font-semibold text-gray-800 hover:text-[#2d358a]">
          <a href={href}>{title}</a>
        </h3>
      </div>
    </div>
  );

  return (
    <div
      id="rs-services"
      className="py-16 md:py-20 bg-cover bg-center"
      // The background image style is kept as per the original HTML
      style={{ backgroundImage: "url(img/bg-patern-2.jpg)" }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Title Section */}
        <div className="text-center mb-10 md:mb-16">
          <div className="text-xl font-semibold text-gray-600 mb-2">Steel Structure Building</div>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            <span className="text-black">Pre Fabricated Building </span>
            <span className="text-[#2d358a]">Steel Structure </span>
          </h2>
        </div>

        {/* Content Section - Text and Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start mb-10">
          
          {/* Left Column: Main Text & First Feature */}
          <div className="order-2 md:order-1">
            <p className="text-gray-700 leading-relaxed mb-6 text-left">
              **Steel structured buildings** are those type of buildings which are built in a metallic structure by using steel. MAK Building System System Leading Industry In **Steel Building Manufacturer in India**. These steel structured buildings are built for supporting many purposes like exterior cladding and interior support. Buildings which are meant for living accommodations, storage, work areas, etc. can be constructed with steel so that there will be a sense of security and support.
            </p>

            <h4 className="text-xl font-semibold mb-6 text-left text-gray-800">
              Advantages Of Steel Structured Buildings
            </h4>

            {/* First Feature Item (Strict tolerance) - Placed here to align with the image top */}
            <ul className="space-y-4">
              <AdvantageListItem title="Strict tolerance">
                Steel is a metal which is very strong and heavy. Due to this feature, it tolerates any sorts of disturbances from the environment or other hazards and protects the space from damage.
              </AdvantageListItem>
            </ul>
          </div>

          {/* Right Column: Image */}
          <div className="order-1 md:order-2">
            <img
              src="img/steel-building-1.jpg" // Actual image source from your HTML
              alt="Steel structure building"
              className="rounded shadow-lg w-full h-auto object-cover mt-2"
            />
          </div>
        </div>
        
        {/* Remaining Feature List Items - Spanning Both Columns */}
        <div className="mb-12">
          <ul className="space-y-4">
            <AdvantageListItem title="Recyclable">
              Steel is a metal which is environmentally friendly. It can be recycled after its usage and so this makes it even more suitable for steel structured buildings. If there is any extra material left, it can be recycled without causing wastage. We are the best choice for people as a **Steel Building Manufacturer in India**.
            </AdvantageListItem>

            <AdvantageListItem title="Cost effective">
              Steel Building Manufacturer in India is makes the steel metal which is readily available and is very less in cost when compared to the other metals used for structured building construction. There won't be too many fluctuations in the cost of this metal making it, even more, cost-effective.
            </AdvantageListItem>

            <AdvantageListItem title="Less maintenance">
              Steel structured buildings require lesser maintenance than any other buildings. Along with fewer maintenance costs, there will also be an increase in the resistance levels and also safety conditions which are the two core factors that support a building's structure.
            </AdvantageListItem>

            <AdvantageListItem title="Flexibility">
              Steel is a metal which can be easily stretched, melted or crafted into whatever shape needed. So this metal is a perfect metal that can be used for bending, twisting and shaping the structure of a building.
            </AdvantageListItem>

            <AdvantageListItem title="Reduces infestations">
              Residential buildings often undergo the problem of infestation which damage most of the resident's belongings. When it comes to steel structured buildings, this problem is eliminated due to the texture of the steel. The reason behind this is that steel studs do not have moisture content and is not at all porous in nature.
            </AdvantageListItem>
          </ul>
        </div>
        
        {/* Concluding Paragraph */}
        <p className="text-gray-700 leading-relaxed text-center mb-12">
          So these are some of the advantages of steel structured buildings which prove that they are the best out of all the options available in the construction market.
        </p>


        {/* Product Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            href="peb-warehouse.html"
            imgSrc="img/prod-img/pre-fabricated-helter.jpg"
            altText="Prefabricated Metal Building Manufacturers"
            title="Pre Fabricated Shelter"
          />

          <ProductCard
            href="industrial-sheds.html"
            imgSrc="img/prod-img/industry-heavy-shutte2.jpg"
            altText="Prefabricated Metal Building Manufacturers"
            title="PEB Mazzanine Building"
          />

          <ProductCard
            href="petrol-pump-canopy.html"
            imgSrc="img/prod-img/petrol-pump.jpg"
            altText="Prefabricated Metal Building Manufacturers"
            title="Petrol Pump Canopy"
          />

          <ProductCard
            href="peb-with-civil-work.html"
            imgSrc="img/prod-img/peb-civil.jpg"
            altText="Prefabricated Metal Building Manufacturers"
            title="PEB With Civil Work"
          />

          <ProductCard
            href="cold-storages.html"
            imgSrc="img/prod-img/cold-storage.jpg"
            altText="Prefabricated Metal Building Manufacturers"
            title="Cold Storages"
          />
          {/* Note: I've maintained the 5 product cards visible in your HTML structure */}
        </div>
      </div>
    </div>
  );
};

export default SteelStructureBuilding;