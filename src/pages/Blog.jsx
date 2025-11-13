import React from "react";
import slider3 from "../assets/slider-3.png";

const blogPosts = [
  {
    title: "Top 10 PEB Manufacturers Companies in India",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/06/Top-10-PEB-Manufacturers-Companies-in-India.png",
    excerpt:
      "From industrial & commercial sectors to residential sectors, the demand for PEB manufacturing has increased...",
    // link: "https://www.makbuildings.com/blog/top-10-peb-manufacturers-company-in-india/",
  },
  {
    title: "Top 10 Prefabricated Metal Building Manufacturers in India",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/06/Top-10-Prefabricated-Metal-Building-Manufacturers-in-India.png",
    excerpt:
      "Prefabricated building solutions have taken over the construction of industrial and commercial buildings...",
    // link: "https://www.makbuildings.com/blog/top-10-prefabricated-metal-building-manufacturers-in-india/",
  },
  {
    title: "Innovations that Enhance The Prefab Multi Storey Building",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/05/Prefab-Multi-Storey-Building.png",
    excerpt:
      "Prefabricated building construction is no longer a trend but a well-established method for industrial and commercial spaces...",
    // link: "https://www.makbuildings.com/blog/prefab-multi-storey-building-india/",
  },
  {
    title: "Top 5 Reasons Why Prefabrication is Best for Factory Sheds?",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/05/Prefabricated-Factory-Shed-1.png",
    excerpt:
      "It is one of the primary goals of every business owner to yield a high return on their investments...",
    // link: "https://www.makbuildings.com/blog/best-prefabricated-factory-shed-india/",
  },
  {
    title:
      "Know the Case Studies that Show What Top Steel Structure Companies in India are Building",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/04/Steel-Structure.png",
    excerpt:
      "India’s commercial, industrial, and public infrastructure is in the middle of a transformation...",
    // link: "https://www.makbuildings.com/blog/top-steel-structure-companies-india/",
  },
  {
    title: "Top 7 Warehouse Construction Trends to Watch in 2025",
    image:
      "https://www.makbuildings.com/blog/wp-content/uploads/2025/04/Warehouse-Construction-1.png",
    excerpt:
      "If you think a warehouse is just four walls and a roof, think again. In 2025, warehouse design is evolving fast...",
    // link: "https://www.makbuildings.com/blog/warehouse-construction-company-india/",
  },
];

const BlogSection = () => {
  return (
    <section className="bg-gray-50">
      {/* Banner Image */}
      <div className="w-full">
        <img
          src={slider3}
          alt="Blog Banner"
          className="w-full h-[250px] sm:h-[350px] object-cover"
        />
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image wrapper for better scaling */}
              <a href={post.link} target="_blank" rel="noopener noreferrer">
                <div className="overflow-hidden h-64">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out"
                  />
                </div>
              </a>

              <div className="p-6 flex flex-col justify-between">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-900 hover:text-blue-700 transition-colors duration-200 leading-snug">
                  <a href={post.link} target="_blank" rel="noopener noreferrer">
                    {post.title}
                  </a>
                </h3>
                <p className="text-gray-600 mb-5 text-sm sm:text-base leading-relaxed">
                  {post.excerpt}
                </p>
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:text-blue-800 text-sm uppercase tracking-wide transition"
                >
                  Read More »
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-14 space-x-2 sm:space-x-3">
          <button className="px-4 sm:px-5 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition">
            « Previous
          </button>
          <button className="px-4 sm:px-5 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition">
            1
          </button>
          <button className="px-4 sm:px-5 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition">
            2
          </button>
          <button className="px-4 sm:px-5 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition">
            3
          </button>
          <button className="px-4 sm:px-5 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition">
            Next »
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
