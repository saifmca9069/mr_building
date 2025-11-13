import img1 from "../assets/peb-building.jpg";
import img2 from "../assets/pre-building.jpg";

export default function Trending() {
  return (
    <section className="py-16 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A192F]">
            What’s <span className="text-[#FFD700]">Trending</span>
          </h2>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition duration-500">
            <img
              src={img1}
              alt="Trending Project 1"
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition duration-500">
            <img
              src={img2}
              alt="Trending Project 2"
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
