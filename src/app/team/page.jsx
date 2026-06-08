'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HiOutlineStar, HiOutlineSparkles, HiOutlineHeart, HiOutlineCheckCircle } from 'react-icons/hi2'

const fadeInUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }
const staggerContainer = { initial: {}, whileInView: { transition: { staggerChildren: 0.1 } }, viewport: { once: true } }
const staggerItem = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }

export default function Team() {
  const teamMembers = [
    {
      name: "Sam",
      title: "Expert Hair Stylist",
      specialties: ["Professional Haircuts", "Face Shape Consultation", "Styling for All Hair Types"],
      image: "/images/business-2.jpg",
      description: "Sam is honestly amazing at what she does - professional, friendly, and always makes hair look perfect every time. She specializes in suggesting hairstyles that suit your face shape perfectly.",
      experience: "5+ Years",
      rating: "5.0",
      testimonial: "Sam is honestly amazing! She's really good at what she does — professional, friendly, and always makes my hair look perfect every time."
    },
    {
      name: "Pam",
      title: "Beauty Specialist",
      specialties: ["Premium Pedicures", "Nail Care", "Beauty Treatments"],
      image: "/images/business-3.jpg",
      description: "Pam delivers outstanding service with attention to detail that makes clients fall in love with their new look. Known for creating a relaxing atmosphere with great music.",
      experience: "4+ Years",
      rating: "5.0",
      testimonial: "Guys, I'm in love! Pam did a great job! I'll definitely come back! And salon has great music and atmosphere too."
    }
  ]

  const expertise = [
    {
      icon: HiOutlineSparkles,
      title: "Face Shape Analysis",
      description: "Expert consultation to find the perfect style that complements your unique facial features"
    },
    {
      icon: HiOutlineHeart,
      title: "Personalized Service",
      description: "Friendly, professional approach that makes every client feel confident and happy"
    },
    {
      icon: HiOutlineCheckCircle,
      title: "Outstanding Results",
      description: "Talented team delivering perfect looks that exceed expectations every time"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <HiOutlineStar className="w-5 h-5 text-yellow-300 mr-2" />
              <span className="text-white text-sm font-medium">4.4★ Rated Expert Team</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Meet Our Talented
              <span className="block bg-gradient-to-r from-yellow-300 to-yellow-100 bg-clip-text text-transparent">
                Beauty Professionals
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Our expert stylists combine professional expertise with a friendly approach, creating perfect looks that make you feel confident and happy every visit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12 lg:mb-16" {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-4">
              Expert Stylists Who Care
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Meet Sam, Pam and our skilled beauty professionals who specialize in creating outstanding results with a personal touch.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="relative h-64 sm:h-80 bg-gradient-to-br from-[#d4af37] to-gray-800 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.title} at Stella Beauty Salon`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <div className="flex items-center text-sm">
                      <HiOutlineStar className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-semibold text-[#2c1810]">{member.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 lg:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#2c1810] mb-1">
                        {member.name}
                      </h3>
                      <p className="text-[#d4af37] font-semibold">{member.title}</p>
                    </div>
                    <div className="bg-[#f8f5f1] px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-[#2c1810]">{member.experience}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {member.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-[#2c1810] mb-3">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span 
                          key={idx}
                          className="inline-flex bg-[#d4af37]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#f8f5f1] rounded-xl p-4">
                    <div className="flex items-start">
                      <div className="flex text-yellow-500 mr-3 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <HiOutlineStar key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <div>
                        <p className="text-sm text-gray-700 italic leading-relaxed">
                          "{member.testimonial}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Expertise */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12 lg:mb-16" {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-4">
              Why Our Team Stands Out
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Our talented team combines professional expertise with a warm, friendly approach that makes every client feel special.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {expertise.map((item, index) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-[#d4af37]" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#2c1810] mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Professional Standards */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div {...fadeInUp}>
              <div className="relative h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-[#d4af37] to-gray-800 rounded-2xl overflow-hidden">
                <Image
                  src="/images/business-4.jpg"
                  alt="Professional salon environment at Stella Beauty Salon"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-6">
                Professional Excellence with a Personal Touch
              </h2>
              <div className="w-16 h-1 bg-[#d4af37] rounded-full mb-6"></div>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                Our team doesn't just deliver outstanding service – we create an experience. With great music, a welcoming atmosphere, and expert skills, we ensure every client leaves feeling confident and happy.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Personalized consultation for every client",
                  "Face shape analysis for perfect styling",
                  "Friendly, professional service approach",
                  "Continuous training in latest techniques"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <HiOutlineCheckCircle className="w-6 h-6 text-[#d4af37] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <motion.a
                href="tel:+97143339080"
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center bg-[#2c1810] text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:bg-[#2c1810]/90 transition-colors duration-200 w-full sm:w-auto justify-center"
              >
                Book with Our Expert Team
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
              Ready for Your Perfect Look?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
              Book with Sam, Pam, or any of our talented stylists for an outstanding experience that will leave you feeling confident and happy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+97143339080"
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#2c1810] px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-gray-50 transition-colors duration-200 w-full sm:w-auto"
              >
                Call +971 4 333 9080
              </motion.a>
              <motion.a
                href="https://wa.me/97143339080"
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-colors duration-200 w-full sm:w-auto"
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