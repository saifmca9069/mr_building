import React from 'react'
 



 // src/components/CompanyProfile.jsx
// import React from "react";
import bgPattern from "../assets/bg-patern-2.jpg";
import aboutImg from "../assets/about-img.jpg";
import AboutMenu from '../components/AboutMenu';
import ContactInfo from '../Homecontent/ContactInfo';

export default function CompanyOverview() {
  return (
    <section
      className="relative bg-cover bg-center mt-10 pt-10"
      style={{ backgroundImage: `url(${bgPattern})` }}
    >
      <div className="container mx-auto px-6">
        {/* Row */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 mb-16">
          {/* Left Column */}
          <div className="lg:w-7/12">
            <div className="mb-6">
              <div className="text-blue-600 font-semibold mb-2">Since 2011</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Company <span className="text-blue-600">Profile</span>
              </h2>
            </div>

            {/* Description */}
            <div className="space-y-4 text-gray-800">
              <p>
                <b>MR Building System Private Limited</b> is one of the
                well-esteemed and renowned organizations, dealing into the
                manufacturing of exceptional quality <b>Pre-Engineered Buildings and Steel Structure</b>. 
                The company was <b>established in the year 2011 in Noida, Uttar Pradesh, India</b> 
                and has achieved great success in offering technically sound and better solutions in the form of pre-engineered steel buildings. 
                Adding to our success and progress, we established <b>MR Steel Building Industry LLC</b> in the <b>year 2022</b>, in Dubai catering to the needs of pre-fabricated structures and buildings in gulf countries.
              </p>
              <p>
                We are a globally recognized and <b>ISO certified</b> brand offering our services in <b>India and multiple other countries including Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, United Arab Emirates, with all African Countries and European Countries.</b>
              </p>
              <p>
                Our pre-engineered steel buildings (PEB) are applicable for a wide range of applications, including: <b>Warehouses, Factories, Construction, Metro Rails, Supermarkets, Aircraft Hangars, Sports Stadiums, Auditoriums, Logistics, Automobiles, Railways, Material Handling, Power generation, Hospital, Colleges, Schools, Power Grid Plant , Steel Plant etc.</b>
              </p>
              <p>Today, a good number of companies and individuals trust <b>MR Building System</b> to construct anything from small storage to giant arenas.</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:w-5/12 relative">
            <img
              src={aboutImg}
              alt="About Us"
              className="rounded-lg shadow-lg w-full object-cover"
            />
            <h3 className="absolute bottom-4 left-4 text-white text-lg font-bold bg-blue-600 px-3 py-1 rounded">
              Established in 2011
            </h3>
          </div>
        </div>

        {/* Why Choose */}
        <div className="space-y-10">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Why Choose MR Building System?
            </h3>
            <p className="text-gray-700">
              <b>MR Building System</b> guarantees to construct PEB structures using high-tensile steel that will last longer and withstand the harshest conditions. You can rest assured of having a strong and reliable building that won’t disappoint you.
              <br />
              <b>Expert engineering team with highly skilled craftsmanship, Use of latest machinery, advanced technology, and superior-quality raw materials, Take care of every detail to ensure quality and efficiency in PEB structures, Lightweight yet guaranteed durability PEB manufacturers.</b>
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              State of the Art Infrastructure
            </h3>
            <p className="text-gray-700">
              Our India Manufacturing Unit is spread in an area of over 1,20,000 sq ft and UAE Manufacturing Plant Area 54,000 sq ft. Covered Plant facility with all machines & Equipment's. It is fully automatic and has a computer-aided manufacturing line to build high-quality products with utmost precision. The facility is adequately equipped with advanced machines, such as:
              <br />
              <b>Beam Drilling Lines, Angle Processing Machines, Flange / Detail Lines, Beam Punching Lines, Plate Punching Machines, HB Machines, Automatic Line, Robotic Welding Machine, CNC Plasma & CNC Machine, Automatic Quality Control Tool, Punching Machine, Roof & Wall Sheeting Machine.</b>
            </p>
            <p className="text-gray-700 mt-2">
              As a next-generation PEB manufacturing company, we focus on <b>digital and automation solutions</b> using <b>AI, ML, and Cloud Technologies</b>, and a <b>data-driven approach</b> for strategic decisions.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Our Services
            </h3>
            <p className="text-gray-700">
              MR Building System offers Profiled <b>Roofing Sheets, Metal Decking Sheets, C & Z Purlins</b> in various industries. We specialize in <b>Turnkey Projects, Civil Work, and Construction Works</b> with PEB structures including:
              <b>Pre Fabricated Structures, Commercial PEB Buildings, Pre Engineering Buildings, Pre Steel Multi Story Buildings, Roofing Solutions</b>.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {[
              {
                title: "Proficiency and Corporate Vision",
                content: `Our clients are able to meet their requirements with perfection. We have sound knowledge and a great helping factor which enables us to make a strong production team and gain success in the modern competitive business. MR Building System made a string foundation with providing the clients with a wide range of services based on accuracy. Quality, Originality, On-time Delivery and Safety, are our basic principles.`
              },
              {
                title: "Quality Is Our First Priority",
                content: `Quality is a key driver at MR Building System and forms the primary core of our working practice. The handling of the latest tools, teams of highly skilled engineers, experienced workforce, finest quality of materials, quality equipment and supervision guarantee superior and reliable quality in all delivered projects.`
              },
              {
                title: "We Are Working On The Following Quality Objectives",
                content: `• Configuring quality management system strategy and objectives in line with the policy of the association.
• Risk-based thinking and execution of risk control.
• Determining the managerial context enables a more efficient implementation of the quality management system.
• Higher emphasis on processes being managed to reach planned goals.
• Effective communication with patrons.
• Integrating quality management system into the business process of the organization.
• Ensuring consumer satisfaction and maintaining greater reliability.
• Ensuring patron loyalty and retention.`
              }
            ].map((item, i) => (
              <Accordion key={i} title={item.title} content={item.content} />
            ))}
          </div>
        </div>
      </div>
      <AboutMenu/>
    </section>
  );
}

// Accordion Component
function Accordion({ title, content }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border rounded shadow">
      <button
        className="w-full text-left px-4 py-2 bg-gray-800 text-white font-semibold"
        onClick={() => setOpen(!open)}
      >
        {title}
      </button>
      {open && (
        <div className="px-4 py-3 text-gray-700 bg-white">
          {content.split("\n").map((line, idx) => (
            <p key={idx} className="mb-2">{line}</p>
          ))}
        </div>
      )}
     
    </div>
   
  );
}
