import React from "react";

// Import images
import BgPattern from "../assets/bg-patern-2.jpg";
import IndustrialShed1 from "../assets/industrial-shed-1.jpg";
import PreEngineeredStructure from "../assets/pre-enginered-structure.jpg";
import PrefabWithMezzanine from "../assets/pre-fabricated-structure-with-mezzaninee.jpg";

export default function PrefabIndustrialShed() {
  return (
    <section
      id="rs-services"
      className="pb-20 sm:pt-20 pt-10"
      style={{
        backgroundImage: `url(${BgPattern})`,
        backgroundSize: "cover",
      }}
    >
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-10">
          <div className="text-lg font-semibold">Prefab Industrial Shed</div>

          <h1 className="text-3xl md:text-4xl font-bold mt-2 leading-snug wld-3">
            <span className="text-black">Prefabricated Industrial </span>
            <span className="text-[#2d358a]">Shed Manufacturer</span>
          </h1>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-6">
          {/* Left */}
          <div>
            <p className="text-gray-800 leading-relaxed">
              <b>Prefabricated industrial shed</b> by <b>MAK Building</b> is
              widely preferred by business owners across the domains. Using
              prefabrication technology, we make industrial sheds with metal
              structures. Our services include planning, resourcing, designing,
              development, fabrication, testing, delivery and assembly of
              prefabricated sheds.
              <br />
              <br />
              Industrial sheds safeguard the equipment from heat, rain, cold,
              and natural forces. They house cranes, rails, joists, and other
              machinery. Being vital to manufacturing and production, we craft
              industrial prefabricated sheds with high-grade engineering and
              advanced machinery.
            </p>
          </div>

          {/* Right Image */}
          <div>
            <img
              src={IndustrialShed1}
              alt="Industrial Shed Banner"
              className="w-full rounded-md object-cover"
            />
          </div>
        </div>

        {/* Additional Content */}
        <div className="mt-4 text-gray-800 space-y-5">
          <h2 className="text-2xl font-semibold ftr">
            PEB Industrial Shed Manufacturing Company
          </h2>

          <p className="leading-relaxed text-gray-800">
            Our{" "}
            <b>
              <a
                // href="https://www.makbuildings.com/blog/prefabricated-factory-shed-india/"
                target="_blank"
                className="text-blue-700 underline"
              >
                prefabricated industrial shed
              </a>
            </b>{" "}
            has a wide scope of applications—from small processing units to
            large manufacturing plants. With 20+ years of experience, we provide
            robust prefab sheds across the globe. Prefabrication ensures speedy
            construction with high precision.
          </p>

          <p className="leading-relaxed text-gray-900">
            Divided into primary frame, secondary frame, and roofing structure.
            Primary frame includes beams and columns, supported by purlins and
            girts. Roofing, cladding, and insulation complete the shed with full
            protection against leakages and natural forces.
          </p>

          <p className="leading-relaxed text-gray-900">
            We adhere to ISO standards, follow building codes, and deliver sheds
            with high durability, flexibility, and scope for modification.
            Prefab sheds can be disassembled and redesigned as the business
            grows.
          </p>

          <p className="leading-relaxed text-gray-900">
            <b>MR Building</b> provides industrial sheds for factories,
            warehouses, workshops, storage units, and multipurpose facilities.
            We have a strong global customer base.
          </p>

          <h2 className="text-2xl font-semibold ftr">
            MR Building – Prefab Shed Manufacturer & Supplier
          </h2>

          <p className="leading-relaxed text-gray-800">
            We are a trusted manufacturer serving India and UAE. With advanced
            machines and streamlined processes, we produce exceptional prefab
            sheds. Every component is tested across stringent quality
            parameters. Choose our prefabricated sheds for long-lasting
            solutions.
          </p>
        </div>
      </div>

      {/* Services Cards */}
      <div className="container mx-auto px-4 mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-md overflow-hidden">
            <a href="pre-engineered-structure.html">
              <img
                src={PreEngineeredStructure}
                className="w-full h-56 object-cover"
                alt="Pre Engineered Structure"
              />
            </a>
            <div className="p-4 text-center">
              <h3 className="font-semibold text-lg">
                <a href="pre-engineered-structure.html">
                  Pre Engineered Structure
                </a>
              </h3>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-md overflow-hidden">
            <a href="Pre-fabricated-structure-with-mezzanine.html">
              <img
                src={PrefabWithMezzanine}
                className="w-full h-56 object-cover"
                alt="Pre Fabricated with Mezzanine"
              />
            </a>
            <div className="p-4 text-center">
              <h3 className="font-semibold text-lg">
                <a href="Pre-fabricated-structure-with-mezzanine.html">
                  Pre Fabricated with Mezzanine
                </a>
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
