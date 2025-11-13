import React from "react";

const EnquiryNow = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 px-4">
            ENQUIRY <span className="text-[#2e3689]">NOW</span>
          </h2>
          <div className="w-full max-w-4xl mx-auto mt-3 sm:mt-4 px-4">
            <div className="h-1 bg-gradient-to-r from-transparent via-[#2e3689] to-transparent"></div>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-lg sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-12">
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-center text-gray-900 mb-6 sm:mb-8 md:mb-10 px-2">
              Please give us your feedback we'll connect with you soon!
            </h3>

            <form
              action="https://keywordindiaenquiry.com/makprefeb/mailer.php"
              method="post"
              className="space-y-4 sm:space-y-6 md:space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Name */}
                <div className="form-group">
                  <label className="block text-gray-900 font-semibold mb-2 sm:mb-3 uppercase text-xs sm:text-sm">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    required
                    className="w-full border-2 border-gray-300 rounded-md px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:border-[#2e3689] focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="form-group">
                  <label className="block text-gray-900 font-semibold mb-2 sm:mb-3 uppercase text-xs sm:text-sm">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail"
                    required
                    className="w-full border-2 border-gray-300 rounded-md px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:border-[#2e3689] focus:outline-none transition-colors"
                  />
                </div>

                {/* City */}
                <div className="form-group">
                  <label className="block text-gray-900 font-semibold mb-2 sm:mb-3 uppercase text-xs sm:text-sm">
                    City
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter Address"
                    required
                    className="w-full border-2 border-gray-300 rounded-md px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:border-[#2e3689] focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="form-group">
                  <label className="block text-gray-900 font-semibold mb-2 sm:mb-3 uppercase text-xs sm:text-sm">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    maxLength="10"
                    placeholder="Enter Your Contact Number"
                    required
                    className="w-full border-2 border-gray-300 rounded-md px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:border-[#2e3689] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="form-group">
                <label className="block text-gray-900 font-semibold mb-2 sm:mb-3 uppercase text-xs sm:text-sm">
                  Write Message
                </label>
                <textarea
                  name="message"
                  placeholder="Your Message Here....."
                  rows="5"
                  required
                  className="w-full border-2 border-gray-300 rounded-md px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:border-[#2e3689] focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <div className="text-left mt-4 sm:mt-6 md:mt-8">
                <button
                  type="submit"
                  name="submit"
                  value="submit"
                  className="w-full sm:w-auto bg-[#2e3689] hover:bg-[#1f2563] text-white font-bold px-8 sm:px-10 md:px-12 py-2.5 sm:py-3 rounded-md transition-all duration-300 uppercase text-xs sm:text-sm tracking-wide"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/917065444646"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl transition-all duration-300 z-50 flex items-center justify-center hover:scale-110"
          aria-label="Contact us on WhatsApp"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default EnquiryNow;