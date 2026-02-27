'use client';

import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaPaperPlane } from 'react-icons/fa';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-light">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-dark to-gray-800 text-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-gray-300">
            We're here to help. Get in touch with us anytime
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-dark mb-8">Contact Information</h2>

            {/* Phone */}
            <div className="card mb-6 hover:shadow-custom-lg">
              <div className="flex items-start gap-4">
                <FaPhone className="text-2xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Phone</h3>
                  <a
                    href="tel:+919559739678"
                    className="text-primary hover:underline font-semibold"
                  >
                    +91 9559739678
                  </a>
                  <p className="text-sm text-gray-600 mt-1">Direct line - Best option</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="card mb-6 hover:shadow-custom-lg">
              <div className="flex items-start gap-4">
                <FaEnvelope className="text-2xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Email</h3>
                  <a
                    href="mailto:info@ahmedautocenter.com"
                    className="text-primary hover:underline font-semibold"
                  >
                    info@ahmedautocenter.com
                  </a>
                  <p className="text-sm text-gray-600 mt-1">24-hour response time</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="card mb-6 hover:shadow-custom-lg">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-2xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-1">Address</h3>
                  <p className="text-gray-700 font-semibold">Ahmad Autocenter</p>
                  <p className="text-gray-600 text-sm">
                    5MV2+CJ3 Hallaur<br />
                    Domariyaganj, Uttar Pradesh 272189<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="card hover:shadow-custom-lg">
              <div className="flex items-start gap-4">
                <FaClock className="text-2xl text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-dark mb-2">Business Hours</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Mon - Fri: 9:00 AM - 9:00 PM</p>
                    <p>Saturday: 10:00 AM - 8:00 PM</p>
                    <p>Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919559739678"
              className="w-full mt-6 flex items-center justify-center gap-2 bg-green-500 text-light px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-dark mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
                  <p className="text-green-800 font-semibold">
                    ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Bulk Order Inquiry"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Enter your message here..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-primary text-light px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
                >
                  <FaPaperPlane /> Send Message
                </button>
              </form>

              <p className="text-xs text-gray-500 mt-4 text-center">
                We respect your privacy. Your information will not be shared.
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-dark mb-6">Find Us on the Map</h2>
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.8874464772466!2d83.37220047509891!3d26.45225922302471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993e5c07d7d7d7d%3A0xc9c9c9c9c9c9c9c9!2s5MV2%2BCJ3%20Ahmad%20Auto%20Center%20Hallaur!5e0!3m2!1sen!2sin!4v1695000000000"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="mt-6 p-4 bg-red-50 border-2 border-primary rounded-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <h3 className="font-bold text-dark mb-2">Ahmad Autocenter</h3>
                <p className="text-gray-700 font-semibold mb-1">5MV2+CJ3, Hallaur</p>
                <p className="text-gray-600 text-sm mb-3">
                  Domariyaganj, Uttar Pradesh 272189<br />
                  India
                </p>
                <div className="space-y-2">
                  <a 
                    href="https://maps.google.com/?q=5MV2+CJ3+Ahmad+Autocenter+Hallaur+Domariyaganj" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block text-primary hover:underline font-semibold text-sm"
                  >
                    🗺️ Open in Google Maps
                  </a>
                  <p className="text-xs text-gray-500">
                    Plus Code: <span className="font-mono bg-gray-100 px-2 py-1 rounded">5MV2+CJ3</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-gray-50 -mx-4 px-4 py-16 rounded-xl">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold text-dark mb-8 text-center">Frequently Asked Questions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-bold text-dark mb-2">What are your delivery times?</h3>
                <p className="text-gray-600 text-sm">
                  We offer delivery within 24-48 hours across India. Express delivery also available on request.
                </p>
              </div>
              <div className="card">
                <h3 className="font-bold text-dark mb-2">Do you offer wholesale discounts?</h3>
                <p className="text-gray-600 text-sm">
                  Yes! Bulk orders receive special discounts. Contact us for customized pricing.
                </p>
              </div>
              <div className="card">
                <h3 className="font-bold text-dark mb-2">Are all products genuine?</h3>
                <p className="text-gray-600 text-sm">
                  Absolutely! 100% genuine products with manufacturer warranty guaranteed.
                </p>
              </div>
              <div className="card">
                <h3 className="font-bold text-dark mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600 text-sm">
                  We accept all major payment methods including UPI, cards, bank transfer, and wallet payments.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
