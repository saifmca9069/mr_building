import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ChevronRight, ArrowLeft, Home, Users, Package, Image, Briefcase, BookOpen, Phone } from "lucide-react";

// ──────────────────────────────────────────────────────────────
//  All image imports
// ──────────────────────────────────────────────────────────────
import prefab1 from "../assets/pre-engineered-structure.png";
import prefab2 from "../assets/prefebricated-industrial-shed.png";
import prefab3 from "../assets/pre-fabricated-structure-with-mezzanine.png";

import peb1 from "../assets/peb-factory-building.png";
import peb2 from "../assets/prefabricated-warehouse.png";
import peb3 from "../assets/industrial-shed.png";
import peb4 from "../assets/peb-factory-shed.png";
import peb5 from "../assets/toll-plaza.png";

import eng1 from "../assets/pre-febricated-building-steel-structure.png";
import eng2 from "../assets/industry-heavy-structue.png";
import eng3 from "../assets/petrol-pump.png";
import eng4 from "../assets/peb-civil.png";
import eng5 from "../assets/pre-febricated-shulter.png";

import multi1 from "../assets/mazzanine-building.png";
import multi2 from "../assets/puf-pannel-building.png";
import multi3 from "../assets/steel-structure-building.png";
import multi4 from "../assets/metalll.png";
import multi5 from "../assets/cold-storagess.png";
import multi6 from "../assets/godown.png";

import civil1 from "../assets/turnkey.png";
import roof1 from "../assets/roofing-solutions.png";
import logo from "../assets/logodesign.png";

const NavigationMenu = () => {
  // Add CSS animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // ──────────────────────────────────────────────────────────────
  //  State
  // ──────────────────────────────────────────────────────────────
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Mobile accordion
  const [openSection, setOpenSection] = useState(null);
  const [openProduct, setOpenProduct] = useState(null);
  const [productStack, setProductStack] = useState([]);

  // ──────────────────────────────────────────────────────────────
  //  Effects
  // ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
        setOpenSection(null);
        setOpenProduct(null);
        setProductStack([]);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  // ── FULL FIX: Prevent horizontal scroll + body lock ──
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // ──────────────────────────────────────────────────────────────
  //  Helpers
  // ──────────────────────────────────────────────────────────────
  const toggleSection = (sec) => {
    if (openSection === sec) {
      setOpenSection(null);
      setOpenProduct(null);
      setProductStack([]);
    } else {
      setOpenSection(sec);
      setOpenProduct(null);
      setProductStack([]);
    }
  };

  const openProductMenu = (product) => {
    setOpenProduct(product.id);
    setProductStack((prev) => [...prev, product]);
  };

  const goBack = () => {
    const newStack = [...productStack];
    newStack.pop();
    setProductStack(newStack);
    if (newStack.length > 0) {
      setOpenProduct(newStack[newStack.length - 1].id);
    } else {
      setOpenProduct(null);
    }
  };

  const closeMobile = () => {
    setMobileMenuOpen(false);
    setOpenSection(null);
    setOpenProduct(null);
    setProductStack([]);
  };

  // ──────────────────────────────────────────────────────────────
  //  Data
  // ──────────────────────────────────────────────────────────────
  const aboutMenu = [
    { label: "Company Overview", link: "/about/company-overview" },
    { label: "Journey", link: "/about/journey" },
    { label: "Health & Safety", link: "/about/health-safety" },
    { label: "Manufacturing Unit", link: "/about/manufacturing-unit" },
    { label: "Our Services", link: "/about/Services" },
    { label: "Completed Projects", link: "/about/completed-projects" },
    { label: "Valued Clients", link: "/about/valued-clients" },
    { label: "Global Presence", link: "/about/global-presence" },
    { label: "Company Ethos", link: "/about/company-ethos" },
    { label: "Chairman Message", link: "/about/chairman-message" },
    { label: "Enquiry", link: "/about/enquiry" },
  ];

  const productRangeMenu = [
    {
      id: "prefab",
      title: "Prefabricated Structures",
      items: [
        { text: "Pre Engineered Structure", link: "/product/Pre_engineered_structure", img: prefab1 },
        { text: "Prefabricated Industrial Shed", link: "/product/Prefabricated_industrial_shed", img: prefab2 },
        { text: "Pre Fabricated Structure with Mezzanine", link: "/product/Pre_fabricated_structure_with_mezzanine", img: prefab3 },
      ],
    },
    {
      id: "peb",
      title: "PEB Building",
      items: [
        { text: "PEB Factory Building", link: "/product/peb-building", img: peb1 },
        { text: "Prefabricated Warehouse", link: "/product/Pre-fabricated-Warehouse", img: peb2 },
        { text: "Industrial Shed", link: "/product/prefab-industrial-shed", img: peb3 },
        { text: "PEB Factory Shed", link: "/product/Peb-Factory-Shed", img: peb4 },
        { text: "Toll Plaza Shed", link: "/product/TollPlazaShed", img: peb5 },
      ],
    },
    {
      id: "pre-eng",
      title: "Pre Engineering Building",
      items: [
        { text: "Pre Fabricated Building Steel Structure", link: "/product/pre-febricated-building-steel-structure", img: eng1 },
        { text: "Pre Fabricated Shelter", link: "/product/Pre-Fabricated-Shelter", img: eng2 },
        { text: "Peb Mezzanine buildings", link: "/product/peb-mezzanine-buildings", img: eng5 },
        { text: "PEB with Civil Work", link: "/product/civil-work", img: eng4 },
        { text: "Petrol pump canopy", link: "/product/Petrolpump", img: eng3 },
      ],
    },
    {
      id: "multi-story",
      title: "Pre Steel Multi Story Building",
      items: [
        { text: "Mezzanine Building", link: "/product/Mazzanine-Building", img: multi1 },
        { text: "Puf Panel Building", link: "/product/Puf-Pannel-Building", img: multi2 },
        { text: "Steel Structure Building", link: "/product/Steel-Structure-Building", img: multi3 },
        { text: "Prefabricated Metal Building", link: "/product/Prefabricated-Metal-Building", img: multi4 },
        { text: "Cold Storages", link: "/product/Cold-Storages", img: multi5 },
        { text: "Godowns", link: "/product/Godowns", img: multi6 },
      ],
    },
    {
      id: "civil",
      title: "Civil Work",
      items: [{ text: "Turnkey Projects", link: "/Turnkey-Projects", img: civil1 }],
    },
    {
      id: "roofing",
      title: "Roofing Solution",
      items: [{ text: "Roofing Solution", link: "/product/roofing-solution", img: roof1 }],
    },
  ];

  const currentProduct = productStack[productStack.length - 1] || hoveredProduct || productRangeMenu[0];

  // ──────────────────────────────────────────────────────────────
  //  Render
  // ──────────────────────────────────────────────────────────────
  return (
    <div className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex-shrink-0">
            <img src={logo} alt="MAK Building" className="h-20 md:h-12" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            <a href="/" className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium transition-colors">
              Home
            </a>

            <div className="relative group">
              <button
                className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium flex items-center transition-colors"
                onMouseEnter={() => setActiveDropdown("about")}
              >
                About Us <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {activeDropdown === "about" && (
                <ul
                  className="absolute left-0 mt-2 w-64 bg-white shadow-xl border rounded-lg py-2 z-50 animate-slideDown"
                  onMouseLeave={() => setActiveDropdown(null)}
                  style={{ animation: 'slideDown 0.3s ease-out forwards' }}
                >
                  {aboutMenu.map((it, i) => (
                    <li key={i}>
                      <a
                        href={it.link}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="relative group">
              <button
                className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium flex items-center transition-colors"
                onMouseEnter={() => {
                  setActiveDropdown("products");
                  setHoveredProduct(productRangeMenu[0]);
                }}
              >
                Product Range <ChevronDown className="ml-1 w-4 h-4" />
              </button>

     {activeDropdown === "products" && (
                <div
                  className="fixed mt-2 bg-white shadow-2xl rounded-lg overflow-hidden z-50 flex animate-slideDown"
                  onMouseLeave={() => {
                    setActiveDropdown(null);
                    setHoveredProduct(null);
                  }}
                  style={{
                    animation: 'slideDown 0.3s ease-out forwards',
                    width: '950px', 
                    maxWidth: '95vw',
                    left: '10%',
                    transform: 'translateX(-50%)',
                    top: '80px'
                  }}
                >
                  {/* Left Sidebar - Categories */}
                  <div className="w-64 flex-shrink-0 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-4 overflow-y-auto" style={{ maxHeight: '500px' }}>
                    <div className="space-y-1">
                      {productRangeMenu.map(sec => (
                        <div
                          key={sec.id}
                          onMouseEnter={() => setHoveredProduct(sec)}
                          className={`px-3 py-2.5 rounded-md cursor-pointer flex items-center justify-between transition-all duration-200 ${
                            hoveredProduct?.id === sec.id
                              ? "bg-white text-blue-900 shadow-md"
                              : "hover:bg-blue-700"
                          }`}
                        >
                          <span className="text-sm font-medium">{sec.title}</span>
                          <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                            hoveredProduct?.id === sec.id ? "translate-x-1" : ""
                          }`} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Content Area - Products Grid */}
                  <div className="flex-1 bg-white overflow-y-auto" style={{ maxHeight: '500px' }}>
                    <div className="p-6">
                      {/* ADJUSTMENT: grid-cols-4 for smaller images/cards */}
                      <div className="grid grid-cols-4 gap-4"> 
                        {currentProduct?.items.map((it, i) => (
                          <a
                            key={i}
                            href={it.link}
                            className="group block bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                            style={{
                              animation: `fadeInUp 0.3s ease-out forwards ${i * 0.05}s`,
                              opacity: 0
                            }}
                          >
                            {/* ADJUSTMENT: Reduced h-32 to h-24 for smaller images */}
                            <div className="h-24 bg-gray-100 overflow-hidden relative"> 
                              <img
                                src={it.img}
                                alt={it.text}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                              />
                            </div>
                            <div className="p-2 text-center"> {/* Adjusted padding */}
                              <p className="text-xs font-medium text-gray-800 group-hover:text-blue-600 line-clamp-2 transition-colors duration-200">
                                {it.text}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a href="/gallery" className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium transition-colors">
              Gallery
            </a>
            <a href="/projects" className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium transition-colors">
              Turnkey Projects
            </a>
            <a href="/blog" className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium transition-colors">
              Blog
            </a>
            <a href="/contact" className="px-4 py-2 text-gray-800 hover:text-blue-600 font-medium transition-colors">
              Contact Us
            </a>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-800 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ─────────────────────── SMOOTH MOBILE MENU WITH FIXED HEIGHT ─────────────────────── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-30 transition-opacity duration-300"
            onClick={closeMobile}
          />
          
          {/* Menu Panel - Slides in from the right */}
          <div className="fixed inset-y-0 right-0 w-11/12 max-w-sm lg:hidden bg-white shadow-2xl transform transition-transform duration-300 ease-out flex flex-col overflow-hidden">
            
            {/* Fixed Header */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
              <img src={logo} alt="MAK Building" className="h-8" />
              <button
                onClick={closeMobile}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
              {/* Back Button with smooth transition */}
              {openProduct && (
                <button
                  onClick={goBack}
                  className="w-full flex items-center gap-3 px-4 py-3 text-blue-600 font-semibold bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-all duration-200 transform hover:scale-[1.02]"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
              )}

              {/* Home */}
              {!openProduct && (
                <a
                  href="/"
                  onClick={closeMobile}
                  className="flex items-center gap-3 px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base w-full group"
                >
                  <Home className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                  Home
                </a>
              )}

              {/* About Us */}
              {!openProduct && (
                <div className="overflow-hidden rounded-xl">
                  <button
                    onClick={() => toggleSection("about")}
                    className="w-full flex items-center justify-between px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base group"
                  >
                    <span className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                      About Us
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-500 transition-all duration-300 ${
                        openSection === "about" ? "rotate-180 text-blue-600" : ""
                      }`} 
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openSection === "about" ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="py-2 space-y-1 border-l-2 border-blue-200 ml-8 pl-4 mt-1">
                      {aboutMenu.map((it, i) => (
                        <a
                          key={i}
                          href={it.link}
                          onClick={closeMobile}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 transform hover:translate-x-1"
                        >
                          {it.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Product Range */}
              {!openProduct && (
                <div className="overflow-hidden rounded-xl">
                  <button
                    onClick={() => toggleSection("products")}
                    className="w-full flex items-center justify-between px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base group"
                  >
                    <span className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                      Product Range
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-500 transition-all duration-300 ${
                        openSection === "products" ? "rotate-180 text-blue-600" : ""
                      }`} 
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openSection === "products" ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="py-2 space-y-2 border-l-2 border-blue-200 ml-8 pl-4 mt-1">
                      {productRangeMenu.map((sec) => (
                        <button
                          key={sec.id}
                          onClick={() => openProductMenu(sec)}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 text-left transform hover:translate-x-1 group"
                        >
                          {sec.title}
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Product Submenu with Images - Scrollable */}
              {openProduct && currentProduct && (
                <div className="space-y-4">
                  <h3 className="px-4 font-bold text-gray-900 text-lg border-b border-gray-200 pb-3 sticky top-0 bg-white">
                    {currentProduct.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 px-2 pb-4">
                    {currentProduct.items.map((it, i) => (
                      <a
                        key={i}
                        href={it.link}
                        onClick={closeMobile}
                        className="flex items-center gap-4 p-3 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:from-blue-50 hover:to-white transition-all duration-300 border border-gray-200 hover:border-blue-300 hover:shadow-md transform hover:scale-[1.02] group"
                      >
                        <div className="w-20 h-20 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden shadow-sm">
                          <img
                            src={it.img}
                            alt={it.text}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 flex-1 line-clamp-2 transition-colors duration-200">
                          {it.text}
                        </p>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-all duration-200 transform group-hover:translate-x-1" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Other Links */}
              {!openProduct && (
                <>
                  <a 
                    href="/gallery" 
                    onClick={closeMobile} 
                    className="flex items-center gap-3 px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base w-full group"
                  >
                    <Image className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    Gallery
                  </a>
                  <a 
                    href="/projects" 
                    onClick={closeMobile} 
                    className="flex items-center gap-3 px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base w-full group"
                  >
                    <Briefcase className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    Turnkey Projects
                  </a>
                  <a 
                    href="/blog" 
                    onClick={closeMobile} 
                    className="flex items-center gap-3 px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-gray-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base w-full group"
                  >
                    <BookOpen className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    Blog
                  </a>
                  <a 
                    href="/contact" 
                    onClick={closeMobile} 
                    className="flex items-center gap-3 px-4 py-3 text-gray-800 hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent rounded-xl font-medium transition-all duration-200 text-base w-full group border-t border-gray-200 mt-2 pt-4"
                  >
                    <Phone className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    Contact Us
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavigationMenu;