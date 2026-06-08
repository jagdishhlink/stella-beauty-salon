'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { HiOutlinePhone, HiOutlineMapPin, HiOutlineClock, HiOutlineEnvelope, HiOutlineCheckCircle } from 'react-icons/hi2'

const fadeInUp = { 
  initial: { opacity: 0, y: 30 }, 
  whileInView: { opacity: 1, y: 0 }, 
  viewport: { once: true }, 
  transition: { duration: 0.5 } 
}

const staggerContainer = { 
  initial: {}, 
  whileInView: { transition: { staggerChildren: 0.1 } }, 
  viewport: { once: true } 
}

const staggerItem = { 
  initial: { opacity: 0, y: 20 }, 
  whileInView: { opacity: 1, y: 0 }, 
  viewport: { once: true } 
}

export default function Contact() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex bg-white/10 backdrop-blur-sm border border-white/20 text-sm px-4 py-2 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              Visit Us in Dubai Silicon Oasis
            </motion.div>
            
            <motion.h1 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Get in Touch with Our
              <span className="block bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                Expert Beauty Team
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-base sm:text-lg md:text-xl leading-relaxed mb-8 text-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Ready for your perfect look? Contact our professional stylists today for personalized beauty consultations and expert services in Dubai Silicon Oasis.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.a
                href="tel:+97143339080"
                className="inline-flex items-center justify-center bg-[#2c1810] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#2c1810]/90 transition-all"
                whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                <HiOutlinePhone className="w-5 h-5 mr-2" />
                Call +971 4 333 9080
              </motion.a>
              
              <motion.a
                href="https://wa.me/97143339080"
                className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
                whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp Consultation
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            {...fadeInUp}
          >
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Beautiful Salon
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Located in the heart of Dubai Silicon Oasis, our salon offers a professional yet friendly atmosphere with outstanding service.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {/* Location Card */}
            <motion.div 
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-md border border-gray-100"
              variants={staggerItem}
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mb-6">
                <HiOutlineMapPin className="w-6 h-6 text-[#d4af37]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Our Location</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Silicon Gates - 1 Bldg<br />
                1st Floor - Nadd Hessa<br />
                Dubai Silicon Oasis<br />
                Dubai, UAE
              </p>
              <motion.a
                href="https://maps.google.com/?q=Silicon+Gates+1+Dubai+Silicon+Oasis"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#2c1810] font-semibold hover:text-[#2c1810]/80 transition-colors"
                whileHover={{ x: 5 }}
              >
                Get Directions →
              </motion.a>
            </motion.div>

            {/* Phone Card */}
            <motion.div 
              className="bg-gradient-to-br from-[#d4af37]/5 to-white p-8 rounded-2xl shadow-md border border-gray-100"
              variants={staggerItem}
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="w-12 h-12 bg-[#2c1810]/10 rounded-xl flex items-center justify-center mb-6">
                <HiOutlinePhone className="w-6 h-6 text-[#2c1810]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Call Us</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Ready to book your appointment? Our friendly team is here to help you schedule your perfect beauty session.
              </p>
              <motion.a
                href="tel:+97143339080"
                className="inline-flex items-center text-[#2c1810] font-semibold hover:text-[#2c1810]/80 transition-colors text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                +971 4 333 9080
              </motion.a>
            </motion.div>

            {/* Hours Card */}
            <motion.div 
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-md border border-gray-100 md:col-span-2 lg:col-span-1"
              variants={staggerItem}
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mb-6">
                <HiOutlineClock className="w-6 h-6 text-[#d4af37]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Opening Hours</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Sunday</span>
                  <span className="font-semibold">Open until 10 PM</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center text-green-700">
                  <HiOutlineCheckCircle className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Currently Open</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Salon Interior & Contact Form */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Salon Images */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900">
                <Image
                  src="/images/business-2.jpg"
                  alt="Stella Beauty Salon interior"
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900">
                  <Image
                    src="/images/business-1.jpg"
                    alt="Professional styling station"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900">
                  <Image
                    src="/images/business-3.jpg"
                    alt="Beauty treatment area"
                    width={300}
                    height={200}
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Book Your Consultation
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Our expert stylists are ready to create your perfect look. Share your beauty goals and we'll get back to you soon.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition-colors"
                    placeholder="+971 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Service
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition-colors"
                  >
                    <option>Select a service</option>
                    <option>Hair Cut & Styling</option>
                    <option>Hair Color & Treatment</option>
                    <option>Pedicure & Manicure</option>
                    <option>Facial Treatment</option>
                    <option>Full Beauty Package</option>
                    <option>Consultation Only</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Tell Us About Your Beauty Goals
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition-colors resize-none"
                    placeholder="Describe your desired look or any specific requirements..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-[#2c1810] text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:bg-[#2c1810]/90 transition-all"
                  whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(44, 24, 16, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Prefer to call directly?
                </p>
                <motion.a
                  href="tel:+97143339080"
                  className="inline-flex items-center justify-center bg-[#d4af37] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#d4af37]/90 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <HiOutlinePhone className="w-4 h-4 mr-2" />
                  Call +971 4 333 9080
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Contact Us */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#d4af37] text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            {...fadeInUp}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Why Choose Stella Beauty Salon?
            </h2>
            <p className="text-base sm:text-lg text-gray-100 max-w-2xl mx-auto">
              Experience the difference with our expert stylists and professional yet friendly atmosphere.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.div 
              className="text-center"
              variants={staggerItem}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">4.4★</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Highly Rated</h3>
              <p className="text-gray-100 text-sm">337+ happy customers love our outstanding service</p>
            </motion.div>

            <motion.div 
              className="text-center"
              variants={staggerItem}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineCheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Expert Stylists</h3>
              <p className="text-gray-100 text-sm">Professional team including specialists Sam and Pam</p>
            </motion.div>

            <motion.div 
              className="text-center"
              variants={staggerItem}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineMapPin className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Prime Location</h3>
              <p className="text-gray-100 text-sm">Convenient Dubai Silicon Oasis location with easy access</p>
            </motion.div>

            <motion.div 
              className="text-center"
              variants={staggerItem}
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiOutlineClock className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Extended Hours</h3>
              <p className="text-gray-100 text-sm">Open until 10 PM daily for your convenience</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="bg-gradient-to-br from-gray-50 to-white p-8 sm:p-12 rounded-2xl shadow-lg text-center max-w-4xl mx-auto"
            {...fadeInUp}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready for Your Perfect Look?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who trust our expert stylists with their beauty needs. Book your appointment today and experience outstanding service in Dubai Silicon Oasis.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+97143339080"
                className="inline-flex items-center justify-center bg-[#2c1810] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#2c1810]/90 transition-all"
                whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(44, 24, 16, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                <HiOutlinePhone className="w-5 h-5 mr-2" />
                Book Your Perfect Look Today
              </motion.a>
              
              <motion.a
                href="https://wa.me/97143339080"
                className="inline-flex items-center justify-center bg-[#d4af37] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#d4af37]/90 transition-all"
                whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(212, 175, 55, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp Consultation
              </motion.a>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <HiOutlineMapPin className="w-4 h-4 mr-1 text-[#d4af37]" />
                  Silicon Gates - Dubai Silicon Oasis
                </div>
                <div className="flex items-center">
                  <HiOutlineClock className="w-4 h-4 mr-1 text-[#d4af37]" />
                  Open until 10 PM daily
                </div>
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">★★★★★</span>
                  4.4/5 from 337+ reviews
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}