import React from 'react';
import { Building2, Store, Briefcase, Factory, ShoppingBag } from 'lucide-react';

const MezzanineBuildings = () => {
  const products = [
    {
      title: "Puf Panel Building",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
      link: "/puf-panel"
    },
    {
      title: "Steel Structure Building",
      image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80",
      link: "/steel-structure-buildings"
    },
    {
      title: "Prefabricated Metal Building",
      image: "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=800&q=80",
      link: "/prefabricated-metal-buildings"
    },
    {
      title: "Cold Storages",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      link: "/cold-storages"
    }
  ];

  const uses = [
    {
      icon: <Store className="w-8 h-8" />,
      title: "Shops",
      description: "Shops use mezzanine for different purposes like storage of raw materials, other equipment, and tools."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Offices",
      description: "For offices and commercial areas, mezzanine serves an ideal purpose because of its high roof. Offices have the option to place this roof either above or below."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Industries",
      description: "Can be utilized for operations such as distribution, warehousing and manufacturing. The structure allows high density based storage within the building."
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: "Retail",
      description: "Retail industry requires large selling space and huge backdrop for storage. Mezzanines create space for sorting, production, and packaging."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section with Background Pattern */}
      <div 
        className="relative py-16 md:py-24 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')",
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(255,255,255,0.9)"
        }}
      >
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold text-lg mb-2">Mezzanine Buildings</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-900">Mezzanine </span>
              <span className="text-blue-900">Building Manufacturers</span>
            </h1>
          </div>

          {/* Main Content Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What Are Mezzanine Buildings?</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Mezzanine buildings are the ones with an intermediary floor in-between the main floors of a building so that there won't be any confusion among the other floors of a building. Mezzanine Buildings usually have low-level ceilings and balcony included in their projects. Mezzanine is a term that is also used to describe the shortest theatre balcony or the starting rows of the theatre. Mezzanine buildings are inspired by the Italian term "mezzanine" which means middle.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Mezzanine buildings have floor systems that are temporary ones and can be installed within the building that is constructed between two native floors. Such kind of structures can be easily relocated or collapsed in many cases. There are three main materials used for the construction of Mezzanine buildings and
                </p>
              </div>
            </div>

            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" 
                alt="Mezzanine Building"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Additional Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <p className="text-gray-700 leading-relaxed mb-6">
              they are fiberglass, steel, and aluminum. These three materials are the best suited in building perfect mezzanine buildings. There will be a variation in the applications for both flooring and decking. They have control over wood products, B-Deck underlayment, aluminum, fiberglass gratings, and heavy-duty steels.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <span className="font-semibold text-blue-900">MAK Building System</span> is a leading <strong>Mezzanine Building Manufacturers</strong>. Our state-of-the-art facilities and dedicated team ensure precision engineering and superior craftsmanship. Enhance your space with our customizable mezzanine solutions designed to maximize efficiency and productivity. Trust MAK Building System for reliable, durable, and cost-effective mezzanine building solutions for your business needs.
            </p>
          </div>

          {/* Uses of Mezzanine */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Uses Of Mezzanine</h2>
            <p className="text-gray-700 mb-8 text-lg">
              In Mezzanine buildings, the mezzanine can be used for many purposes. Some of those purposes are as follows:
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {uses.map((use, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-900 text-white p-3 rounded-lg flex-shrink-0">
                      {use.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{use.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{use.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Related Products</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <a
              key={index}
              href={product.link}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {product.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Enhance Your Space?
          </h3>
          <p className="text-blue-100 text-lg mb-6">
            Contact us today for customized mezzanine building solutions
          </p>
          <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Get a Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default MezzanineBuildings;