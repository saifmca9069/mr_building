import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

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
import logo from "../assets/logo.jpg";

const NavigationMenu = () => {
  // ──────────────────────────────────────────────────────────────
  //  State
  // ──────────────────────────────────────────────────────────────
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Mobile accordion
  const [openSection, setOpenSection] = useState(null);
  const [openProduct, setOpenProduct] = useState(null);

  // ──────────────────────────────────────────────────────────────
  //  Effects
  // ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
        setOpenSection(null);
        setOpenProduct(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileMenuOpen]);

  // ──────────────────────────────────────────────────────────────
  //  Helpers (pure JS)
  // ──────────────────────────────────────────────────────────────
  const toggleSection = (sec) => {
    setOpenSection(prev => (prev === sec ? null : sec));
    setOpenProduct(null);
  };

  const toggleProduct = (id) => {
    setOpenProduct(prev => (prev === id ? null : id));
  };

  const closeMobile = () => setMobileMenuOpen(false);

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
        { text: "Prefabricated Warehouse", link: "/product/prefab-industrial-shed", img: peb2 },
        { text: "Industrial Shed", link: "/product/prefab-industrial-shed", img: peb3 },
        { text: "PEB Factory Shed", link: "/product/peb-building", img: peb4 },
        { text: "Toll Plaza Shed", link: "/product/prefab-structure-mezzanine", img: peb5 },
      ],
    },
    {
      id: "pre-eng",
      title: "Pre Engineering Building",
      items: [
        { text: "Pre Fabricated Building Steel Structure", link: "/product/pre-engineering-building", img: eng1 },
        { text: "Pre Fabricated Shelter", link: "/product/prefab-industrial-shed", img: eng2 },
        { text: "Petrol Pump Canopy", link: "/product/peb-building", img: eng3 },
        { text: "PEB with Civil Work", link: "/product/civil-work", img: eng4 },
        { text: "Pre Fabricated Shulter", link: "/product/roofing-solution", img: eng5 },
      ],
    },
    {
      id: "multi-story",
      title: "Pre Steel Multi Story Building",
      items: [
        { text: "Mezzanine Building", link: "/product/multi-story-building", img: multi1 },
        { text: "Puf Panel Building", link: "/product/multi-story-building", img: multi2 },
        { text: "Steel Structure Building", link: "/product/multi-story-building", img: multi3 },
        { text: "Prefabricated Metal Building", link: "/product/multi-story-building", img: multi4 },
        { text: "Cold Storages", link: "/product/multi-story-building", img: multi5 },
        { text: "Godowns", link: "/product/multi-story-building", img: multi6 },
      ],
    },
    {
      id: "civil",
      title: "Civil Work",
      items: [{ text: "Turnkey Projects", link: "/projects", img: civil1 }],
    },
    {
      id: "roofing",
      title: "Roofing Solution",
      items: [{ text: "Roofing Solution", link: "/product/roofing-solution", img: roof1 }],
    },
  ];

  const currentProduct = hoveredProduct || productRangeMenu[0];

  // ──────────────────────────────────────────────────────────────
  //  Render
  // ──────────────────────────────────────────────────────────────
  return (
    <div className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex-shrink-0">
            <img src={logo} alt="Logo" className="h-10 md:h-12" />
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
                  className="absolute left-0 mt-2 w-64 bg-white shadow-xl border rounded-lg py-2 z-50"
                  onMouseLeave={() => setActiveDropdown(null)}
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
                onMouseEnter={() => setActiveDropdown("products")}
              >
                Product Range <ChevronDown className="ml-1 w-4 h-4" />
              </button>

              {activeDropdown === "products" && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-[90vw] max-w-7xl bg-white shadow-2xl rounded-lg overflow-hidden z-50 flex"
                  onMouseLeave={() => {
                    setActiveDropdown(null);
                    setHoveredProduct(null);
                  }}
                >
                  <div className="w-80 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-4 overflow-y-auto max-h-[80vh]">
                    {productRangeMenu.map(sec => (
                      <div
                        key={sec.id}
                        onMouseEnter={() => setHoveredProduct(sec)}
                        className={`px-4 py-3 rounded-lg cursor-pointer flex items-center justify-between transition-all ${
                          hoveredProduct?.id === sec.id
                            ? "bg-white text-blue-900 shadow-md"
                            : "hover:bg-blue-700"
                        }`}
                      >
                        <span className="font-medium text-sm">{sec.title}</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 p-6 bg-gray-50 overflow-y-auto max-h-[80vh]">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {currentProduct?.items.map((it, i) => (
                        <a
                          key={i}
                          href={it.link}
                          className="group block bg-white rounded-lg shadow-sm hover:shadow-xl transition-all overflow-hidden border border-gray-200"
                        >
                          <div className="h-32 bg-gray-100 overflow-hidden">
                            <img
                              src={it.img}
                              alt={it.text}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div className="p-3">
                            <p className="text-xs font-medium text-gray-800 group-hover:text-blue-600 line-clamp-2">
                              {it.text}
                            </p>
                          </div>
                        </a>
                      ))}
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

      {/* ─────────────────────── MOBILE MENU (FIXED) ─────────────────────── */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-16 md:top-20 bg-white z-40 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 5rem)" }}
        >
          <nav className="px-4 py-5 space-y-1" role="navigation">
            <a
              href="/"
              onClick={closeMobile}
              className="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
            >
              Home
            </a>

            <div>
              <button
                onClick={() => toggleSection("about")}
                aria-expanded={openSection === "about"}
                className="w-full flex items-center justify-between px-4 py-3 text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                About Us
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === "about" ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openSection === "about" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pt-2 pb-3 space-y-1 border-l-2 border-gray-200 pl-4">
                  {aboutMenu.map((it, i) => (
                    <a
                      key={i}
                      href={it.link}
                      onClick={closeMobile}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
                    >
                      {it.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={() => toggleSection("products")}
                aria-expanded={openSection === "products"}
                className="w-full flex items-center justify-between px-4 py-3 text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                Product Range
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openSection === "products" ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openSection === "products" ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pt-2 pb-3 space-y-2 border-l-2 border-gray-200 pl-4">
                  {productRangeMenu.map(sec => (
                    <div key={sec.id}>
                      <button
                        onClick={() => toggleProduct(sec.id)}
                        aria-expanded={openProduct === sec.id}
                        className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 rounded transition-colors"
                      >
                        {sec.title}
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${openProduct === sec.id ? "rotate-90" : ""}`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          openProduct === sec.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pt-1 pb-2 pl-4 space-y-1">
                          {sec.items.map((it, i) => (
                            <a
                              key={i}
                              href={it.link}
                              onClick={closeMobile}
                              className="block px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            >
                              {it.text}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {[
              { href: "/gallery", label: "Gallery" },
              { href: "/projects", label: "Turnkey Projects" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact Us" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={closeMobile}
                className="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
};

export default NavigationMenu;