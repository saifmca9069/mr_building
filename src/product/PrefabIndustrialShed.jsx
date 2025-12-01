import React from 'react';

// Custom colors for consistency (from original file)
const makColors = {
    blue: '#2d358a',
    black: '#000000',
};

// Reusable Product Card Component (kept separate for cleaner JSX structure, but still in the same file)
const ProductCard = ({ title, imageText, color, href }) => {
    // Determine the text color for the placeholder image based on background color
    const textColor = color === '38a169' || color === '3498db' ? 'ffffff' : '000000';
    
    return (
        <div className="bg-white shadow-xl rounded-xl overflow-hidden transform hover:scale-[1.02] transition duration-300">
            <a href={href} className="block">
                <img 
                    src={`https://placehold.co/600x400/${color}/${textColor}?text=${imageText.replace(/\s/g, '+')}`} 
                    alt={title} 
                    className="w-full h-56 object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x400/cccccc/333333?text=${imageText.replace(/\s/g, '+')}` }}
                />
            </a>
            <div className="p-6 text-center">
                <h3 className="font-semibold text-xl">
                    <a href={href} className="text-mak-black hover:text-mak-blue transition" style={{ color: makColors.black }}>
                        {title}
                    </a>
                </h3>
            </div>
        </div>
    );
};


// Main Application Component, adopting the structure of the user's example
const App = () => {
    // Styling to simulate the background pattern from the original file
    const sectionBgStyle = {
        backgroundColor: '#fcfcfc',
        backgroundImage: 'radial-gradient(#efefef 1px, transparent 0)',
        backgroundSize: '20px 20px',
    };

    return (
        <section
            id="rs-services"
            className="pb-20 pt-10 sm:pt-20"
            style={sectionBgStyle}
        >
            <div className="container mx-auto px-4 max-w-7xl">
                
                {/* Title Section (Combined from both structures) */}
                <div className="text-center mb-12 md:mb-16">
                    <div className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: makColors.blue }}>
                        Industrial Sheds
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                        <span style={{ color: makColors.black }}>Prefabricated Industrial</span>
                        <span style={{ color: makColors.blue }}> Shed Manufacturer</span>
                    </h1>
                    <div className="h-1 w-20 mx-auto mt-4 rounded-full" style={{ backgroundColor: makColors.blue }}></div>
                </div>

                {/* Main Content (Text & Image) - New Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-10">
                    
                    {/* Left - Main Descriptive Text */}
                    <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                        <p>
                            Pre-engineered buildings are the top choice for industrial sheds due to their shorter construction time, excellent durability, and quality. <b>MAK Building</b> is the best manufacturer of <b>industrial sheds in India</b>. With a wide scope of customization and proven expertise, we have made a mark in the construction industry with our top-tier sheds. We have a large base of clients from prestigious industries who have trusted us for their industrial sheds.
                        </p>
                        
                        <p className="text-gray-800">
                            There is cutting-edge machinery in our state-of-the-art manufacturing facility, and our team is adept at operating these machines with mastery. The advanced software and tools are used in designing, quality analysis, and precise fabrication processes. We are certified by ISO as we adhere to international standards. Our team remains committed to our high-quality benchmark, delivering our clients with exceedingly brilliant industrial sheds.
                        </p>
                    </div>

                    {/* Right Image Placeholder */}
                    <div className="rounded-xl shadow-2xl overflow-hidden sticky top-8 transform hover:scale-[1.01] transition duration-300">
                        <img 
                            // Placeholder replacing IndustrialShed1
                            src="https://placehold.co/600x400/2d358a/ffffff?text=Industrial+Shed+Design" 
                            alt="Industrial Shed Banner" 
                            className="w-full h-auto object-cover"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/cccccc/333333?text=Image+Not+Found" }}
                        />
                    </div>
                </div>
                
                {/* Additional Content / Features Section */}
                <div className="mt-10 text-gray-800 space-y-8 pt-8 border-t border-gray-200">
                    
                    <h2 className="text-3xl font-bold border-l-4 pl-4" style={{ borderColor: makColors.blue }}>
                        Features of Our Industrial Sheds
                    </h2>
                    
                    <div className="text-gray-700 text-lg leading-relaxed space-y-6">
                        <p>Our industrial sheds stand out as we maintain high-quality standards in our manufacturing process and quality control. Made from top-grade raw material, we employ highly productive methods to accomplish the projects in due time. The key features of our industrial sheds are versatile applications, scalability, customized design, and a controlled & secure environment for the workforce and manufacturing facilities within the building. Our skilled designers and architects use their creativity and experience in designing the most optimized layout that includes the drawing whole structure, material types, dimensions, and the components required.</p>

                        <p>The basic components of our industrial sheds include the main frame, the secondary frame, and the roofing system. Some of the sheds may also need mezzanine floors for extra floor space. The main frame consists of beams, columns, and trusses, forming the skeleton of the shed. Purlins, eave struts, and girts support the primary members, i.e., roof and walls, by evenly distributing the load and bracing against lateral forces like winds. Roofing panels enclose the top of the building, protecting against direct sun exposure, rain, and dust. The roofing system also has cladding for insulation and thermal stability.</p>

                        <p>Being the top manufacturer of <b>industrial sheds in India</b>, we provide great benefits through our prefabrication methods. It saves time up to 50% compared to traditional construction methods, since we fabricate the components simultaneously in our factory, where we use high-end machinery to accomplish the process at an express rate while maintaining consistency. The structure is designed with flexibility so that future expansions or modifications can be accommodated by the building. The steel has a lighter weight for the same strength of concrete, hence it requires less foundation work. We can design long-spanning structures as per the needs of our clients by making large beams and purlins.</p>

                        <p>The scope of our industrial shed is huge. We have served clients with industrial sheds for manufacturing plants, chemical processing plants, storage sheds, research and development facilities, warehouses, agriculture sheds, and many more.</p>
                    </div>

                    <h2 className="text-3xl font-bold border-l-4 pl-4 pt-4" style={{ borderColor: makColors.blue }}>
                        Choose MAK Building for Industrial Sheds
                    </h2>

                    <div className="text-gray-700 text-lg leading-relaxed">
                        <p className="mb-6">For business owners from diverse sectors looking for <b>industrial sheds in India</b>, <b>MAK Building</b> is the best manufacturer to consider. With our wide scope of customization, excellent craftsmanship, well-equipped manufacturing facility, and qualified workforce, we make excellent industrial sheds for our clients. Quality is uncompromised here. We have quality supervisors who ensure it is maintained at every stage of manufacturing. Choose us to get the most efficient and durable industrial shed for your business.</p>
                    </div>
                </div>


                {/* Related Products / Services Cards */}
                <div className="mt-16 pt-8 border-t border-gray-200">
                    <h2 className="text-3xl font-bold text-center text-mak-black mb-10">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        
                        {/* Product Card 1 */}
                        <ProductCard 
                            title="PEB Factory Building" 
                            imageText="PEB Factory" 
                            color="38a169" 
                            href="peb-factory-building.html"
                        />

                        {/* Product Card 2 */}
                        <ProductCard 
                            title="Prefabricated Warehouse" 
                            imageText="Prefab Warehouse" 
                            color="9b59b6" 
                            href="peb-warehouse.html"
                        />

                        {/* Product Card 3 */}
                        <ProductCard 
                            title="PEB Factory Shed" 
                            imageText="PEB Shed" 
                            color="e67e22" 
                            href="factory-sheds.html"
                        />

                        {/* Product Card 4 */}
                        <ProductCard 
                            title="Toll Plaza Shed" 
                            imageText="Toll Plaza" 
                            color="3498db" 
                            href="toll-plaza-shed.html"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

// Export the main component
export default App;