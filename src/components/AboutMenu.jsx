import { Copy, Book, MessageCircle, Sun, Users, Calculator, TrendingUp } from 'lucide-react';

export default function AboutMenu() {
  const menuItems = [
    { icon: Copy, title: 'About Us', href: '/about', active: true },
    { icon: Book, title: 'Company Ethos', href: '/company-ethos', active: false },
    { icon: MessageCircle, title: "MD's Message", href: '/md-message', active: false },
    { icon: Sun, title: 'Mission & Vision', href: '/mission-vision', active: false },
    { icon: Users, title: 'Terms & Conditions', href: '/terms-conditions', active: false },
    { icon: Calculator, title: 'Building Structure', href: '/building-structure', active: false },
    { icon: TrendingUp, title: 'Globle Presence', href: '/global-presence', active: false }
  ];

  return (
    <div className="relative overflow-hidden py-20" style={{
      backgroundImage: 'url(https://www.makbuildings.com/img/bg-patern-2.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      {/* Overlay for better content visibility */}
      <div className="absolute inset-0 bg-white/40"></div>
      
      {/* Decorative Background Element - Top Left */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-yellow-400 via-yellow-300 to-orange-400 rounded-full opacity-90 blur-3xl -translate-x-1/3 -translate-y-1/3"></div>
      
      {/* Decorative Background Element - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-gray-200 via-gray-100 to-white rounded-full opacity-60 blur-3xl translate-x-1/4 translate-y-1/4"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            EXPLORE MORE <span className="text-blue-900">ABOUT US</span>
          </h2>
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.href}
                className={`group relative flex flex-col items-center justify-center p-6 rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  item.active
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-900 hover:text-white'
                }`}
              >
                <div className={`mb-4 transition-transform duration-300 group-hover:scale-110 ${
                  item.active ? 'text-white' : 'text-blue-900 group-hover:text-white'
                }`}>
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h3 className={`text-sm font-semibold text-center leading-tight ${
                  item.active ? 'text-white' : 'text-gray-800 group-hover:text-white'
                }`}>
                  {item.title}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}