// import footerBg from "../assets/footer-bg-1.png";
import footerLogo from "../assets/footer-banner.jpg";

const Footer = () => {
  return (
    <footer className="bg-gray-200 text-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo */}
          <div>
            <img
              src={footerLogo}
              alt="MR Building Footer Logo"
              className="w-full max-w-sm rounded-lg shadow-lg"
            />
          </div>

          {/* Product Range */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-900">Product Range</h4>
            <ul className="space-y-2 text-gray-700">
              <li><a href="prefabricated-structures.html" className="hover:text-blue-900">Prefabricated Structures</a></li>
              <li><a href="peb-building.html" className="hover:text-blue-900">PEB Building</a></li>
              <li><a href="pre-engineering-building.html" className="hover:text-blue-900">Pre Engineered Buildings</a></li>
              <li><a href="multi-story-buildings.html" className="hover:text-blue-900">Pre Steel Multi Story Building</a></li>
              <li><a href="roofing-solution.html" className="hover:text-blue-900">Roofing Solutions</a></li>
              <li><a href="prefabricated-industrial-shed.html" className="hover:text-blue-900">Industrial Shed</a></li>
              <li><a href="peb-warehouse.html" className="hover:text-blue-900">Prefabricated Warehouse</a></li>
              <li><a href="peb-factory-building.html" className="hover:text-blue-900">PEB Factory Building</a></li>
              <li><a href="peb-factory-shed.html" className="hover:text-blue-900">PEB Factory Shed</a></li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-900">Get in Touch</h4>
            
            <h6 className="font-bold text-gray-900 mb-2">Head Office</h6>
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-semibold">Address :</span> 805, Tower-B, Noida One Tower, Sec-62, Noida 201301
            </p>
            <p className="mb-4 flex items-center gap-2">
              <span className="text-gray-900">📞</span>
              <a href="tel:+917065444646" className="text-blue-800 font-semibold hover:text-blue-900">
                +91-8700417848
              </a>
            </p>

            <h6 className="font-bold text-gray-900 mb-2 mt-6">Factory</h6>
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-semibold">Address :</span> F-363, Phase-1, UPSIDC, MG Road, Hapur (Ghaziabad) 201015 (U.P) India
            </p>
            <p className="flex items-center gap-2">
              <span className="text-gray-900">📞</span>
              <a href="tel:+919891444646" className="text-blue-800 font-semibold hover:text-blue-900">
                +91-8700417848
              </a>
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-900">Important Resources</h4>
            <ul className="space-y-2 text-gray-700">
              <li><a href="about.html" className="hover:text-blue-900">About Us</a></li>
              <li><a href="services.html" className="hover:text-blue-900">Services</a></li>
              <li><a href="health-safety.html" className="hover:text-blue-900">Safety Policy</a></li>
              <li><a href="manufacturing-unit.html" className="hover:text-blue-900">Manufacturing Units</a></li>
              <li><a href="completed-projects.html" className="hover:text-blue-900">Projects</a></li>
              <li><a href="client.html" className="hover:text-blue-900">Clients</a></li>
              <li><a href="gallery.html" className="hover:text-blue-900">Gallery</a></li>
              <li><a href="contact.html" className="hover:text-blue-900">Contact</a></li>
              <li><a href="/blog/" className="hover:text-blue-900">Blog and Articles</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Marquee Section */}
      <div className="bg-white border-t border-gray-300 py-4 text-sm text-gray-700">
        <div className="container mx-auto">
          <marquee behavior="scroll" direction="left" className="flex items-center">
            <span className="inline-flex space-x-8">
              <a href="color-coated-sheets.html" className="hover:text-blue-900">Color Coated Sheets</a>
              <span className="text-gray-400">|</span>
              <a href="pre-engineered-buildings.html" className="hover:text-blue-900">Pre Engineered Buildings</a>
              <span className="text-gray-400">|</span>
              <a href="solar-panel-mounting-structure.html" className="hover:text-blue-900">Solar Panel Mounting Structure</a>
              <span className="text-gray-400">|</span>
              <a href="structural-steel-fabrication.html" className="hover:text-blue-900">Structural Steel Fabrication</a>
              <span className="text-gray-400">|</span>
              <a href="rob-bridge.html" className="hover:text-blue-900">Rob Bridge</a>
              <span className="text-gray-400">|</span>
              <a href="heavy-structure-india.html" className="hover:text-blue-900">Heavy Structure India</a>
              <span className="text-gray-400">|</span>
              <a href="heavy-steel-bridge.html" className="hover:text-blue-900">Heavy Steel Bridge</a>
            </span>
          </marquee>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {/* <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-blue-900 text-white p-4 rounded-full shadow-lg hover:bg-blue-800 transition-all z-50"
        aria-label="Scroll to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button> */}
    </footer>
  );
};

export default Footer;