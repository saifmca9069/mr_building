import img1 from "../assets/pre-structure-building.png";
import img2 from "../assets/pre-engineering-building.png";
import img3 from "../assets/peb-building-12.png";
import img4 from "../assets/roofing-system.png";

export default function ProductRange() {
  const products = [
    {
      title: "PEB Turnkey Projects",
      desc: "MR Building System is the best PEB Structure Manufacturers, PEB Manufacturers And PEB Suppliers.",
      img: img1,
      link: "#",
    },
    {
      title: "Pre Engineering Building",
      desc: "PEB Buildings are mostly made up of steel and highly homogenous material that will work.",
      img: img2,
      link: "#",
    },
    {
      title: "PEB Multi Story Building",
      desc: "We are a well-known name, which is occupied with offering an exclusive range of Building.",
      img: img3,
      link: "#",
    },
    {
      title: "Roofing Solution",
      desc: "Roofing solution is a combination of smart technology, smart engineering, smart construction.",
      img: img4,
      link: "#",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A192F]">
            Discover <span className="text-[#FFD700]">Our Range</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our product range has been widely acclaimed for its quality and
            sturdy construction. We are recognized among the top PEB companies
            by offering durable and resistant infrastructural solutions.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="group bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#0A192F] group-hover:text-[#FFD700]">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
