import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const PEBCivilWork = () => {
  const advantages = [
    "Fast-track construction that allows faster assembly and installation",
    "Versatile structures that can be customized for various needs such as large clear spans, mezzanine floors, and architectural finishes",
    "Structural integrity and a robust steel framework that provides excellent resistance against seismic forces, extreme weather conditions, and fire hazards",
    "Energy-efficient structures that can be integrated with insulation systems providing thermal efficiency and minimizing energy consumption",
    "The eco-friendly and long-lasting structure that can be reused and cycled that contributes to environmental betterment"
  ];

  const products = [
    {
      title: "Pre Febricated Building Steel Structure",
      image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80",
      link: "/pre-febricated-building-steel-structure"
    },
    {
      title: "Pre Fabricated Shelter",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      link: "/pre-fabricated-shelter"
    },
    {
      title: "PEB Mazzanine Building",
      image: "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=800&q=80",
      link: "/mezzanine-buildings"
    },
    {
      title: "Petrol Pump Canopy",
      image: "https://images.unsplash.com/photo-1545262810-77515befe149?w=800&q=80",
      link: "/petrol-pump-canopy"
    },
    {
      title: "Cold Storages",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      link: "/cold-storages"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white py-12 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-gray-600 text-sm mb-2">PEB With Civil Work</p>
            <h1 className="text-4xl md:text-5xl font-bold relative inline-block">
              <span className="text-gray-900">PEB With </span>
              <span className="text-blue-900">Civil Work</span>
              {/* Watermark */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <span className="text-[120px] font-bold text-gray-100 opacity-30 select-none pointer-events-none" style={{ letterSpacing: '0.05em' }}>
                  PEB With Civil Work
                </span>
              </div>
            </h1>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8 mt-20">
            <div className="space-y-4 text-justify">
              <p className="text-gray-700 leading-relaxed">
                MAK Building System is a leading company, specializing in PEB With Civil Works. Our PEB structures are utilized in several prestigious projects and applications in various industries, including warehousing, manufacturing, logistics, automobile, agriculture, aviation, sports, commercial, and non-commercial.
              </p>
              <p className="text-gray-700 leading-relaxed">
                At MAK Building System, we have our in-house state-of-the-art manufacturing facility which is equipped with advanced technology and inventive machinery that assure efficiency in our production process. Our team of skilled professionals, involving engineers, architects, and technicians, works vigorously to deliver exceptional PEB solutions that meet the unique requirements of each project. Apart from that, we follow careful steps during the material selection process.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                alt="PEB Civil Work"
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>
          </div>

          {/* Additional Content */}
          <div className="space-y-6 text-justify">
            <p className="text-gray-700 leading-relaxed">
              We source only the highest quality steel and other construction materials to guarantee the durability and strength of our PEB with Civil Works structures. Moreover, our observation of strict quality assurance protocols ensures that every component goes through rigorous testing and inspection before being incorporated into the final product.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With our expertise and commitment to quality, we have gained a reputation in the industry as a trusted supplier of PEB with Civil Works. There are several Advantages of our PEBs.
            </p>
          </div>
        </div>
      </div>

      {/* Advantages Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Advantages Of PEB With Civil Work</h2>
          
          <div className="space-y-4 mb-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <p className="text-gray-700 leading-relaxed">{advantage}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-justify">
            <p className="text-gray-700 leading-relaxed">
              Compared to conventional construction methods, our PEBs reduce material expenses and labor costs. They ensure seamless and efficient construction experience with civil works.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you are searching for the superlative PEB with Civil Works, MAK Building System is the greatest brand in the industry. Our delivered high-quality structures benefit only profitability in return such as ensuring timely project completion, requiring less maintenance and labor costs, and leading long-term life sustainability.
            </p>
          </div>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <a
                key={index}
                href={product.link}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-blue-900 hover:text-blue-700 transition-colors">
                    {product.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300 z-50"
        aria-label="WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
};

export default PEBCivilWork;