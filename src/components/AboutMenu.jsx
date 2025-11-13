import { Copy, Book, MessageCircle, Award, Users, Building, BarChart3 } from 'lucide-react';

export default function AboutMenu() {
  const menuItems = [
    { icon: Copy, title: 'About Us', href: '/about', active: true },
    { icon: Book, title: 'Company Ethos', href: '/company-ethos', active: false },
    { icon: MessageCircle, title: "MD's Message", href: '/md-message', active: false },
    { icon: Award, title: 'Mission & Vision', href: '/mission-vision', active: false },
    { icon: Users, title: 'Terms & Conditions', href: '/terms-conditions', active: false },
    { icon: Building, title: 'Building Structure', href: '/building-structure', active: false },
    { icon: BarChart3, title: 'Globle Presence', href: '/global-presence', active: false }
  ];

  return (
    <div className="relative bg-gray-50 py-16 md:py-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-90"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-200 rounded-full translate-x-1/3 translate-y-1/3 opacity-50"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gray-100 rounded-full opacity-60"></div>
      
      {/* Scroll to Top Button */}
      <button 
        className="fixed bottom-8 right-8 bg-indigo-900 text-white p-4 rounded-full shadow-lg hover:bg-indigo-800 transition-colors z-50"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            EXPLORE MORE <span className="text-indigo-900">ABOUT US</span>
          </h2>
        </div>

        {/* Menu Cards */}
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={index}>
                  <a
                    href={item.href}
                    className={`block text-center p-6 border rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      item.active
                        ? 'bg-indigo-900 text-white border-indigo-900'
                        : 'bg-white text-gray-800 border-gray-200 hover:border-indigo-900'
                    }`}
                  >
                    <div className="flex justify-center mb-4">
                      <Icon 
                        className={`w-12 h-12 ${item.active ? 'text-white' : 'text-indigo-900'}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="text-sm md:text-base font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}