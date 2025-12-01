'use client';

import React from 'react';
import { Link } from 'react-router-dom';

// IMPORT IMAGES
import mainImg from '../assets/pre-engineeringg.jpg';
import card1 from '../assets/prefabricated-industrial-shedd.jpg';
import card2 from '../assets/pre-fabricated-structure-with-mezzaninee.jpg';

const Pre_engineered_structure = () => {
  return (
    <section
      className="py-12 sm:py-16 bg-cover bg-center"
      style={{ backgroundImage: "url('/img/bg-patern-2.jpg')" }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-gray-500 mb-2">
            Pre Engineered Structure
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-black">Pre Engineered </span>
            <span className="text-[#4052b5]">Structure</span>
          </h2>
        </div>

        {/* Main Content Section - Flex Layout with Text and Image */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-6 sm:p-8 md:p-10 mb-8">
          {/* Flex Container for Text and Image */}
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 mb-8">
            {/* Text Content */}
            <div className="flex-1">
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                MAK Building System Provide The Best{' '}
                <strong>
                  Prefab Construction in India, Prefabricated Structures in India and Prefab Structure in India.
                </strong>{' '}
                Schools are places where children come to learn things. This is why school needs to be a place
                where they can sit and learn things in a comfortable manner. For this, the schools should be
                built with proper planning. The structure and layout should be planned with diligence and
                keeping in mind all these aspects. Provider of Prefab Construction in India & Prefabricated
                Structures in India is designed in keeping the modern-day world in mind. There are many
                facilities that one can experience in a Prefab Structure.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                The prefabricated buildings are a lot in the trend these days. They are created using the
                process of Prefab structure and prefabrication. The units are mostly factory made. These units
                are assembled on the site to form the complete structure which is called prefabricated
                buildings.
              </p>
            </div>

            {/* Image - Right Side */}
            <div className="flex-1 lg:flex-shrink-0 lg:w-[45%]">
              <img
                src={mainImg}
                alt="Pre Engineered Structure"
                className="rounded-lg shadow-md object-cover w-full h-[250px] sm:h-[300px] lg:h-full"
              />
            </div>
          </div>

          {/* Benefits Section */}
          <div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#4052b5] mb-4">
              Benefits Of Pre Engineered Structure In India:
            </h4>
            <p className="text-gray-700 text-sm sm:text-base mb-6">
              Prefabricated schools have a lot of benefits. In the below section, few of these benefits are
              discussed in detail:
            </p>

            <ul className="space-y-4 text-gray-700 text-sm sm:text-base">
              <li className="flex items-start">
                <span className="text-[#4052b5] mr-3 mt-1 flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <span className="font-bold text-gray-900">Modern Look: </span>
                  <span>
                    The prefabricated schools designed with Prefab structure are built with modern technology.
                    Therefore, in terms of appearance it casts a very modern look in the eyes of the onlookers.
                    Being an educational institution, if the buildings look modern, people will consider it more
                    over the ones which have traditional look.
                  </span>
                </div>
              </li>

              <li className="flex items-start">
                <span className="text-[#4052b5] mr-3 mt-1 flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <span className="font-bold text-gray-900">Built in less time: </span>
                  <span>
                    The prefabricated schools designed with Prefab Structure in India are built with latest
                    technology. They are made with the units that are manufactured. These units are then
                    assembled to form a structure. Since, the construction only limited to assembling the units on
                    the site, it takes less time.
                  </span>
                </div>
              </li>

              <li className="flex items-start">
                <span className="text-[#4052b5] mr-3 mt-1 flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <span className="font-bold text-gray-900">Can equip with all the luxurious facilities: </span>
                  <span>
                    We live in a world where everyone wants to experience luxury. The Prefab Structure in India and
                    prefabricated schools are built with a quite custom setting. The outlook of the house is modern
                    and there is space to place all the luxurious appliances and equipment that one desires of.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Closing Paragraph */}
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-6">
            MAK Building System the one stop solution MAK Building System known for best making Prefabricated
            Structures in india and for best Prefab Construction in india. We present us as one of the most
            recognized infrastructure company of Prefab Structure in India which deals in prefabricated buildings. With the reviews from
            hundreds of satisfied customers, MAK Building System has garnered a hotspot and has specialized in building prefabricated schools and Prefabricated Structures in
            india.
          </p>
        </div>

        {/* Product Cards Grid - 2 Cards Side by Side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <Link to="/prefabricated-industrial-shed">
              <div className="relative h-56 sm:h-64">
                <img src={card1} alt="Prefabricated Industrial Shed" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 text-center bg-gray-50">
                <h3 className="text-base sm:text-lg font-semibold text-[#4052b5] hover:text-[#2d358a] transition-colors">
                  Prefabricated Industrial Shed
                </h3>
              </div>
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <Link to="/Pre-fabricated-structure-with-mezzanine">
              <div className="relative h-56 sm:h-64">
                <img src={card2} alt="Pre Fabricated with Mezzanine" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 text-center bg-gray-50">
                <h3 className="text-base sm:text-lg font-semibold text-[#4052b5] hover:text-[#2d358a] transition-colors">
                  Pre Fabricated with Mezzanine
                </h3>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pre_engineered_structure;