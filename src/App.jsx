import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Default Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Product from "./pages/Product";
import Gallery from "./pages/Gallery";
import TurnkeyProjects from "./pages/TurnkeyProjects";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

// About Sub Pages
import CompanyOverview from "./about/CompanyOverview";
import Journey from "./about/Journey";
import HealthSafety from "./about/HealthSafety";
// import Enquiry from "./pages/about/Enquiry";
import Enquiry from "./about/Enquiry";
import ManufacturingUnit from "./about/ManufacturingUnit";
import TermsConditions from "./about/TermsConditions";
import OurServices from "./about/OurServices";
// import CompletedProjects from "./about/CompletedProjects";
import CompletedProjects from "./components/CompletedProjects";

import ValuedClients from "./components/ValuedClients";
import GlobalPresence from "./components/GlobalPresence";
import CompanyEthos from "./components/CompanyEthos";
import ChairmanMessage from "./about/ChairmanMessage";

// Product Sub Pages
import TopPEBCompanies from ".//product/TopPEBCompanies";
import PrefabIndustrialShed from ".//product/PrefabIndustrialShed";
import TollPlazaShed from "./product/TollPlazaShed";
import PEBBuilding from ".//product/PEBBuilding";
import PreEngineeringBuilding from ".//product/PreEngineeringBuilding";
import MultiStoryBuilding from ".//product/MultiStoryBuilding";
import CivilWork from ".//product/CivilWork";
import RoofingSolution from ".//product/RoofingSolution";
import CompanyProfile from "./components/CompanyProfile";
import Pre_engineered_structure from "./product/Pre_engineered_structure";
import Prefabricated_industrial_shed from "./product/prefabricated_industrial_shed";
import Pre_fabricated_structure_with_mezzanine from "./product/Pre_fabricated_structure_with_mezzanine";
import PrefabricatedWarehouse from "./product/PrefabricatedWarehouse";
import PebFactoryShed from "./product/PebFactoryShed";
import SteelStructure from "./product/SteelStructure";
import PreFabricatedShelter from "./product/PreFabricatedShelter";
import Mezzaninebuildings from "./product/PebMezzaninebuildings";
import Petrolpump from "./product/Petrolpump";
import PebMezzaninebuildings from "./product/PebMezzaninebuildings";
import PufPanelBuilding from "./product/PufPanelBuilding";
import SteelStructureBuilding from "./product/SteelStructureBuilding";
import PrefabricatedMetalBuilding from "./product/PrefabricatedMetalBuilding";
import ColdStorages from "./product/ColdStorages";
import Godowns from "./product/Godowns";




// Gallery Sub Pages
// import PhotoGallery1 from "./pages/gallery/PhotoGallery1";
// import PhotoGallery2 from "./pages/gallery/PhotoGallery2";
// import PhotoGallery3 from "./pages/gallery/PhotoGallery3";



function App() {
  return (
    <Router>
      <div className=" font-poppins overflow-x-hidden">
        {/* Topbar + Navbar */}
        <Topbar />
        <Navbar />

        {/* Main Routes */}
        <main className="flex-1">
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/projects" element={<TurnkeyProjects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
           

            {/* About Sub Routes */}
            <Route path="/about/company-overview" element={<CompanyOverview />} />
            <Route path="/about/journey" element={<Journey />} />
            <Route path="/about/health-safety" element={<HealthSafety />} />
            <Route path="/about/enquiry" element={<Enquiry />} />
            <Route path="/about/manufacturing-unit" element={<ManufacturingUnit />} />
            <Route path="/about/terms-conditions" element={<TermsConditions />} />
            <Route path="/about/Services" element={<OurServices />} />
            <Route path="/about/completed-projects" element={<CompletedProjects />} />
            <Route path="/about/valued-clients" element={<ValuedClients />} />
            <Route path="/about/global-presence" element={<GlobalPresence />} />
            <Route path="/about/company-ethos" element={<CompanyEthos />} />
            <Route path="/about/chairman-message" element={<ChairmanMessage />} />
           

            {/* Product Sub Routes */}
            <Route path="/product/top-peb-companies" element={<TopPEBCompanies />} />
            <Route path="/product/prefab-industrial-shed" element={<PrefabIndustrialShed />} />
            <Route path="/product/TollPlazaShed" element={<TollPlazaShed />} />
            <Route path="/product/peb-building" element={<PEBBuilding />} />
            <Route path="/product/pre-engineering-building" element={<PreEngineeringBuilding />} />
            <Route path="/product/multi-story-building" element={<MultiStoryBuilding />} />
            <Route path="/product/civil-work" element={<CivilWork />} />
            <Route path="/product/roofing-solution" element={<RoofingSolution />} />
            <Route path="/product/Pre_engineered_structure" element={<Pre_engineered_structure />} />
            <Route path="/product/Prefabricated_industrial_shed" element={< Prefabricated_industrial_shed/>} />
            <Route path="/product/Pre_fabricated_structure_with_mezzanine" element={< Pre_fabricated_structure_with_mezzanine/>} />
             <Route path="/product/Pre-fabricated-Warehouse" element={<PrefabricatedWarehouse />} />
             <Route path="/product/Peb-Factory-Shed" element={<PebFactoryShed />} />
             <Route path="/product/pre-febricated-building-steel-structure" element={<SteelStructure/>} />
             <Route path="/product/Pre-Fabricated-Shelter" element={<PreFabricatedShelter/>} />
             <Route path="/product/peb-mezzanine-buildings" element={<PebMezzaninebuildings/>} />
             <Route path="/product/Petrolpump" element={<Petrolpump/>}/>
            <Route path="/product/Puf-Pannel-Building" element={<PufPanelBuilding/>}/>
         <Route path="/product/Steel-Structure-Building" element={<SteelStructureBuilding/>}/>
       <Route path="/product/Prefabricated-Metal-Building" element={<PrefabricatedMetalBuilding/>}/>
       <Route path="/product/Cold-Storages" element={<ColdStorages/>}/>
              <Route path="/product/Godowns" element={<Godowns/>}/>
                     <Route path="/product/Turnkey-Projects" element={<TurnkeyProjects/>}/>






              



            {/* Gallery Sub Routes */}
            {/* <Route path="/gallery/photo1" element={<PhotoGallery1 />} />
            <Route path="/gallery/photo2" element={<PhotoGallery2 />} />
            <Route path="/gallery/photo3" element={<PhotoGallery3 />} /> */}
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
