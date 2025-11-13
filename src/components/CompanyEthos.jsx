import React from "react";
import { motion } from "framer-motion";

// 🖼 Import images properly
import commitment from "../assets/commitment.jpg";
import professionalism from "../assets/professionalism.jpg";
import collaborative from "../assets/Collaborative.jpg";
import bgPattern from "../assets/bg-patern-2.jpg";

const ethosCardsTop = [
  { img: commitment, title: "Commitment" },
  { img: professionalism, title: "Professionalism" },
  { img: collaborative, title: "Collaborative" },
];

const ethosCardsBottom = [
  { title: "Client Focus", desc: "As trusted advisors, everything we do is valued by clients." },
  { title: "Quality", desc: "We are proud to stand behind the quality of work we deliver." },
  { title: "Safety", desc: "We act consciously every day to keep ourselves and our team safe." },
  { title: "Excellence", desc: "Delivering what we promise and exceeding expectations." },
  { title: "Integrity", desc: "We always act with integrity through fairness and accountability." },
  { title: "Sustainability", desc: "We understand the bigger picture and add value to the bottom line." },
  { title: "Our Community", desc: "We provide advice, connections, training, and easy-to-use resources." },
  { title: "Respect", desc: "We value everybody within and outside the organization for their contribution." },
];

const CompanyEthos = () => {
  return (
    <section
      className="relative py-24 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgPattern})` }}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-lg font-semibold text-[#2d358a] tracking-wide uppercase">
            Company Ethos
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-black">Company </span>
            <span className="text-[#2d358a]">Ethos</span>
          </h2>
          <div className="w-24 h-[3px] bg-[#c9a33f] mx-auto mt-5 rounded-full"></div>
        </div>

        {/* Top 3 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {ethosCardsTop.map((card, index) => (
            <motion.div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-lg border border-gray-200 bg-white"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-out"
                />
                {/* Overlay effect */}
                <div className="absolute inset-0 bg-[#2d358a]/60 opacity-0 group-hover:opacity-100 transition duration-500"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 text-center py-4 bg-white/90">
                <h3 className="text-xl font-semibold text-[#2d358a]">{card.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom 8 Ethos Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ethosCardsBottom.map((card, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-md hover:shadow-xl transition duration-300 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="mb-3">
                <div className="w-10 h-[3px] bg-[#c9a33f] mx-auto mb-3 rounded-full"></div>
                <h3 className="text-lg font-bold text-[#2d358a] mb-2">{card.title}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyEthos;
