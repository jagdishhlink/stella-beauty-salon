'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HiOutlineSparkles, HiOutlineStar, HiOutlineHeart, HiOutlineCheckCircle } from 'react-icons/hi2'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true }
}

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }
}

const scaleOnHover = {
  whileHover: { scale: 1.05 },
  transition: { duration: 0.3 }
}

export default function Gallery() {
  const transformations = [
    {
      id: 1,
      category: "Hair Cut & Style",
      description: "Perfect layered cut with styling that suits face shape",
      image: "/images/business-1.jpg"
    },
    {
      id: 2,
      category: "Complete Makeover",
      description: "Full transformation with hair and beauty services",
      image: "/images/business-2.jpg"
    },
    {
      id: 3,
      category: "Color & Cut",
      description: "Professional hair coloring with expert cut",
      image: "/images/business-3.jpg"
    },
    {
      id: 4,
      category: "Bridal Style",
      description: "Elegant bridal hair and makeup for special day",
      image: "/images/business-4.jpg"
    },
    {
      id: 5,
      category: "Hair Treatment",
      description: "Deep conditioning and styling for healthy hair",
      image: "/images/business-5.jpg"
    },
    {
      id: 6,
      category: "Modern Cut",
      description: "Contemporary styling with professional finish",
      image: "/images/business-6.jpg"
    },
    {
      id: 7,
      category: "Highlight & Style",
      description: "Beautiful highlights with perfect styling",
      image: "/images/business-7.jpg"
    },
    {
      id: 8,
      category: "Updo Style",
      description: "Elegant updo for events and special occasions",
      image: "/images/business-8.jpg"
    },
    {
      id: 9,
      category: "Pedicure & Care",
      description: "Relaxing pedicure with outstanding service",
      image: "/images/business-9.jpg"
    }
  ]

  const testimonialHighlights = [
    {
      quote: "always makes my hair look perfect",
      author: "Ravindi Perera",
      service: "Hair Cut & Style"
    },
    {
      quote: "great music and atmosphere",
      author: "Q WeQ",
      service: "Complete Service"
    },
    {
      quote: "suggested the hairstyle that would suit my face",
      author: "Hasinie Bulusu",
      service: "Professional Consultation"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm mb-6"
            >
              <HiOutlineSparkles className="w-4 h-4 mr-2" />
              Real Client Transformations
            </motion.div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Before & After
              <span className="block bg-gradient-to-r from-white to-[#f8f5f1] bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              See the amazing transformations our talented stylists create. Every client leaves feeling confident and happy with their perfect new look.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-8 text-white/80"
            >
              <div className="flex items-center">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <HiOutlineStar key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm">4.4/5 Rating</span>
              </div>
              <div className="w-px h-4 bg-white/30"></div>
              <span className="text-sm">337+ Happy Clients</span>
              <div className="w-px h-4 bg-white/30"></div>
              <span className="text-sm">Expert Stylists</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center bg-[#d4af37]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full mb-4">
              <HiOutlineHeart className="w-4 h-4 mr-2" />
              Outstanding Results
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Real Transformations by Our 
              <span className="text-[#d4af37]"> Talented Team</span>
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              From expert haircuts to complete makeovers, see how our professional stylists create perfect looks tailored to each client's face shape and style.
            </p>
          </motion.div>

          <motion.div 
            {...staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {transformations.map((item) => (
              <motion.div
                key={item.id}
                {...staggerItem}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                  <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden bg-gradient-to-br from-[#d4af37]/20 to-gray-100">
                    <Image
                      src={item.image}
                      alt={`${item.category} transformation at Stella Beauty Salon`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-[#2c1810] text-xs font-medium">{item.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
                      {item.category}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Highlights */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#f8f5f1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center bg-[#d4af37]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full mb-4">
              <HiOutlineCheckCircle className="w-4 h-4 mr-2" />
              Client Love
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say About 
              <span className="text-[#d4af37]"> Their Results</span>
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto"></div>
          </motion.div>

          <motion.div 
            {...staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {testimonialHighlights.map((testimonial, index) => (
              <motion.div
                key={index}
                {...staggerItem}
                whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-md text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <HiOutlineStar key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </div>
                <blockquote className="text-gray-700 text-base italic mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-[#2c1810] text-sm">{testimonial.author}</p>
                  <p className="text-[#d4af37] text-xs uppercase tracking-wide mt-1">
                    {testimonial.service}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-[#d4af37]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full mb-4">
                <HiOutlineSparkles className="w-4 h-4 mr-2" />
                Behind the Magic
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our Salon 
                <span className="text-[#d4af37]"> Experience</span>
              </h2>
              <div className="w-16 h-1 bg-[#d4af37] rounded-full mb-6"></div>
              <p className="text-base text-gray-600 leading-relaxed mb-6">
                Located in the heart of Dubai Silicon Oasis, our salon combines professional expertise with a friendly, welcoming atmosphere. With great music and outstanding service, every visit is designed to make you feel confident and beautiful.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <HiOutlineCheckCircle className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Expert Stylists</h4>
                    <p className="text-gray-600 text-sm">Professional team including specialists Sam and Pam</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <HiOutlineHeart className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Personalized Service</h4>
                    <p className="text-gray-600 text-sm">Suggesting hairstyles that perfectly suit your face</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <HiOutlineSparkles className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Great Atmosphere</h4>
                    <p className="text-gray-600 text-sm">Relaxing environment with great music</p>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#d4af37]/20 to-gray-100">
                <Image
                  src="/images/business-10.jpg"
                  alt="Stella Beauty Salon interior atmosphere"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#d4af37] rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="text-white font-bold text-lg">4.4★</div>
                  <div className="text-white/80 text-xs">Rating</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp} className="text-white">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Ready for Your Perfect Look?
            </h2>
            <p className="text-base sm:text-lg text-white/90 mb-8 leading-relaxed">
              Join hundreds of happy clients who trust our talented stylists. Book your appointment today and discover your perfect new look.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+971433390800"
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-[#2c1810] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#2c1810]/90 transition-colors duration-300 inline-flex items-center justify-center"
              >
                Book Your Perfect Look Today
              </motion.a>
              <motion.a
                href="https://wa.me/971433390800"
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-colors duration-300 inline-flex items-center justify-center"
              >
                WhatsApp Consultation
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}