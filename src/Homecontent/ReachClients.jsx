import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import mapImg from "../assets/map.png";

// Client logos (same as before)
import c1 from "../assets/c1.png";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.png";
import c4 from "../assets/c4.png";
import c5 from "../assets/c5.png";
import c6 from "../assets/c6.png";
import c7 from "../assets/c7.png";
import c8 from "../assets/c8.png";
import c9 from "../assets/c9.png";
import c10 from "../assets/c10.png";
import c11 from "../assets/c11.png";
import c12 from "../assets/c12.png";
import c13 from "../assets/c13.png";
import c14 from "../assets/c14.png";
import c15 from "../assets/c15.png";

const ReachClients = () => {
  const clients = [
    c1, c2, c3, c4, c5, c6, c7, c8, c9,
    c10, c11, c12, c13, c14, c15
  ];

  // Chunk for carousel (only for desktop)
  const chunkSize = 9;
  const clientChunks = [];
  for (let i = 0; i < clients.length; i += chunkSize) {
    clientChunks.push(clients.slice(i, i + chunkSize));
  }

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left - Our Reach */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Our <span className="text-yellow-500">Reach</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We are catering to the parts of global market with assurance of quality
            products as well as services.
          </p>
          <img
            src={mapImg}
            alt="Our Reach Map"
            className="rounded-lg shadow-md"
          />
        </div>

        {/* Right - Our Clients */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Our <span className="text-yellow-500">Clients</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We serve breakthrough prefab solutions for utmost customer delight.
            Here are just few of them.
          </p>

          {/* Desktop: Carousel | Mobile: Grid */}
          <div className="md:block hidden">
            <Slider {...settings}>
              {clientChunks.map((chunk, i) => (
                <div key={i}>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
                    {chunk.map((logo, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center p-2 border rounded-md shadow-sm hover:shadow-md transition"
                      >
                        <img
                          src={logo}
                          alt={`Client ${i * chunkSize + idx + 1}`}
                          className="h-12 sm:h-16 object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* Mobile: Static Grid */}
          <div className="md:hidden block">
            <div className="grid grid-cols-3 gap-3">
              {clients.map((logo, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center p-2 border rounded-md shadow-sm"
                >
                  <img
                    src={logo}
                    alt={`Client ${i + 1}`}
                    className="h-12 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ReachClients;