import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    phone: '',
    message: ''
  });

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section with World Map Background */}
      <div className="relative h-64 overflow-hidden bg-blue-400">
        {/* World Map Background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://www.makbuildings.com/img/mapping.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        {/* Navigation */}
        <div className="relative z-10 flex justify-end items-center px-4 md:px-8 py-4 text-white text-sm">
          <span>Home</span>
          <span className="mx-2">›</span>
          <span className="font-semibold">Contact Us</span>
        </div>

        {/* Icons */}
        <div className="relative z-10 flex justify-center items-center gap-4 md:gap-8 mt-8 px-4">
          <div className="bg-white bg-opacity-95 p-5 md:p-7 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
            <Phone className="w-10 h-10 md:w-14 md:h-14 text-blue-500" strokeWidth={1.5} />
          </div>
          <div className="bg-white bg-opacity-95 p-5 md:p-7 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
            <div className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center text-blue-500 font-bold text-3xl md:text-5xl">@</div>
          </div>
          <div className="bg-white bg-opacity-95 p-5 md:p-7 rounded-3xl shadow-xl transform hover:scale-105 transition-transform">
            <Mail className="w-10 h-10 md:w-14 md:h-14 text-blue-500" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Main Content with World Map Background */}
      <div 
        className="relative py-12 md:py-16"
        style={{
          backgroundImage: 'url(https://www.makbuildings.com/img/mapping.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-white opacity-80"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          {/* Get In Touch Section */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16">
            GET IN <span className="text-blue-600">TOUCH</span>
          </h1>

          {/* Company Info Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-20">
            {/* MAK Building System */}
            <div className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-blue-600">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-800">MR Building System Private Limited</h2>
                  <div className="space-y-2 text-sm md:text-base text-gray-700">
                    <p>
                      <span className="font-medium">Head Office:</span> 805, Tower-B, Noida One Tower, Sec-62, Noida 201301
                    </p>
                    <p>
                      <span className="font-medium">Factory:</span> F-363, Phase-1, UPSIDC, MG Road, Hapur, Ghaziabad, UP 201015
                    </p>
                    <p>
                      <span className="font-medium">Call:</span> <a href="tel:+917065444646" className="text-blue-600 hover:underline">+91-7065444646</a>, <a href="tel:+919891444646" className="text-blue-600 hover:underline">+91-9891444646</a>
                    </p>
                    <p className="break-all">
                      <span className="font-medium">Email:</span> <a href="mailto:info@makbuildings.com" className="text-blue-600 hover:underline">info@makbuildings.com</a>, <a href="mailto:makbuildingsystem@gmail.com" className="text-blue-600 hover:underline">makbuildingsystem@gmail.com</a>
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Google Map */}
              <div className="mt-6">
                <p className="font-medium mb-3 text-gray-800">Map:</p>
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2283293089945!2d77.36136868096627!3d28.622918112936773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce544d76b6091%3A0x4bf3dfc8c77c1cb6!2sNoida%20One%2C%20Rasoolpur%20Nawada%2C%20Industrial%20Area%2C%20Sector%2062%2C%20Noida%2C%20Uttar%20Pradesh%20201309!5e0!3m2!1sen!2sin!4v1756449070129!5m2!1sen!2sin" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* MAK PREFAB STEEL */}
            <div className="bg-white rounded-lg shadow-xl p-6 md:p-8 border-t-4 border-blue-600">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-800">MR PREFAB STEEL CONTRACTING LLC</h2>
                  <div className="space-y-2 text-sm md:text-base text-gray-700">
                    <p>
                      <span className="font-medium">Corporate Office:</span> 507-20, Mai Tower, Al Nahda, Dubai - UAE
                    </p>
                    <p>
                      <span className="font-medium">Factory:</span> Industrial Area, Umm al quwain (UAQ).U.A.E
                    </p>
                    <p>
                      <span className="font-medium">Call:</span> <a href="tel:+971585234646" className="text-blue-600 hover:underline">+971-585234646</a>
                    </p>
                    <p className="break-all">
                      <span className="font-medium">Email:</span> <a href="mailto:info@makbuildings.com" className="text-blue-600 hover:underline">info@makbuildings.com</a>, <a href="mailto:makbuildingsystem@gmail.com" className="text-blue-600 hover:underline">makbuildingsystem@gmail.com</a>
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Google Map */}
              <div className="mt-6">
                <p className="font-medium mb-3 text-gray-800">Map:</p>
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.483516540214!2d55.36033958014006!3d25.287954120031493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5c641d5a9e2f%3A0x9e2a1fef589bd3b0!2sMai%20Tower%20-%20Al%20Qusais%20-%20Al%20Nahda%201%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sin!4v1756449505788!5m2!1sen!2sin" 
                    width="100%" 
                    height="300" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="bg-white rounded-lg shadow-2xl p-6 md:p-12 max-w-5xl mx-auto border-t-4 border-gray-300">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-2">
              CONTACT <span className="text-gray-300">US</span>
            </h2>
            <p className="text-center text-gray-600 mb-10 text-sm md:text-base">Please fill the form we will connect with you soon!</p>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 uppercase">Your Name</label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm md:text-base bg-gray-50"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 uppercase">Email Address</label>
                  <input
                    type="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm md:text-base bg-gray-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* City Field */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 uppercase">City</label>
                  <input
                    type="text"
                    placeholder="Enter Address"
                    value={formData.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm md:text-base bg-gray-50"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 uppercase">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter Your Contact Number"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-sm md:text-base bg-gray-50"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2 uppercase">Write Message</label>
                <textarea
                  placeholder="Your Message Here....."
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none text-sm md:text-base bg-gray-50"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  onClick={handleSubmit}
                  className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-10 rounded transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm md:text-base uppercase"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}