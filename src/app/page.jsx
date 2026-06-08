'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { HiOutlinePhone, HiOutlineMapPin, HiOutlineClock, HiOutlineStar, HiOutlineCheckCircle, HiOutlineArrowRight, HiOutlineChevronDown, HiOutlineBolt, HiOutlineWrench, HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineSparkles, HiOutlineHeart } from 'react-icons/hi2'
import { useState } from 'react'

export default function HomePage() {
  const [expandedFaq, setExpandedFaq] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-[60vh] bg-gradient-to-br from-[#d4af37] via-[#2c1810] to-gray-900 flex items-center"
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 sm:mb-6"
            >
              Where Perfect Hair Meets Professional Care
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg lg:text-xl leading-relaxed mb-8 text-gray-200"
            >
              Our talented stylists create amazing looks that make you feel confident and happy every time. Experience outstanding service in Dubai Silicon Oasis.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="tel:+97143339080"
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                className="w-full sm:w-auto bg-[#2c1810] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <HiOutlinePhone className="w-5 h-5" />
                Book Your Perfect Look Today
              </motion.a>
              <motion.a
                href="https://wa.me/97143339080"
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                className="w-full sm:w-auto bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.56-.01-.188 0-.669.25-.669.25s-.7.75-.7 1.5c0 .75.8 2.4.8 2.4s2.4 4.2 6.4 5.2c4 1 4.7.8 5.5.7.8-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3z"/>
                </svg>
                WhatsApp Consultation
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Trust Indicators Bar */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white border-b border-gray-100 py-6"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center">
                <HiOutlineClock className="w-6 h-6 text-[#d4af37]" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Open Until 10 PM</div>
                <div className="text-sm text-gray-600">Daily Hours</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center">
                <HiOutlineMapPin className="w-6 h-6 text-[#d4af37]" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Dubai Silicon Oasis</div>
                <div className="text-sm text-gray-600">Premium Location</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="flex text-yellow-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <HiOutlineStar key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : 'fill-current opacity-50'}`} />
                ))}
              </div>
              <div>
                <div className="font-semibold text-gray-900">4.4★ Rating</div>
                <div className="text-sm text-gray-600">337+ Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Services Overview */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Expert Beauty Services
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
            >
              From expert haircuts to relaxing pedicures, our talented team delivers outstanding results across all our beauty services. We suggest styles that perfectly suit your face shape and lifestyle.
            </motion.p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: HiOutlineBolt,
                title: "Professional Hair Cuts",
                description: "Expert stylists who suggest perfect cuts for your face shape",
                image: "business-6.jpg"
              },
              {
                icon: HiOutlineSparkles,
                title: "Beauty Treatments", 
                description: "Relaxing pedicures and comprehensive beauty services",
                image: "business-7.jpg"
              },
              {
                icon: HiOutlineHeart,
                title: "Styling Consultation",
                description: "Personalized advice on hairstyles that suit your lifestyle",
                image: "business-8.jpg"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-48">
                  <Image
                    src={`/images/${service.image}`}
                    alt={service.title}
                    width={400}
                    height={200}
                    unoptimized
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-[#d4af37]" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
                <div className="border-l-4 border-[#d4af37] pl-0 ml-6 h-1"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Customer Reviews */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              What Our Clients Say
            </motion.h2>
            <div className="flex items-center justify-center gap-2 text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <HiOutlineStar key={i} className="w-6 h-6 fill-current" />
              ))}
              <span className="text-gray-600 ml-2 font-semibold">4.4/5 from 337+ reviews</span>
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                text: "Sam is honestly amazing! She's really good at what she does — professional, friendly, and always makes my hair look perfect every time. I always leave feeling confident and happy.",
                author: "Ravindi Perera",
                rating: 5,
                highlight: "always makes my hair look perfect"
              },
              {
                text: "Guys, I'm in love! Pam did a great job! I'll definitely come back! And salon has great music and atmosphere too",
                author: "Q WeQ", 
                rating: 5,
                highlight: "great music and atmosphere"
              },
              {
                text: "Sam was so friendly and very professional. She suggested the hairstyle that would suit my face. Her work was outstanding.",
                author: "Hasinie Bulusu",
                rating: 5,
                highlight: "suggested the hairstyle that would suit my face"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 shadow-lg border-l-4 border-l-[#d4af37] relative"
              >
                <div className="absolute top-4 right-4 text-4xl text-[#d4af37] opacity-20">"</div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <HiOutlineStar key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4 relative z-10">"{review.text}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-gray-900">— {review.author}</p>
                  <p className="text-sm text-[#d4af37] font-medium mt-1">✓ {review.highlight}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* About / Why Choose Us */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8 lg:mb-0"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#d4af37] to-gray-800 rounded-2xl shadow-xl">
                <Image
                  src="/images/business-2.jpg"
                  alt="Stella Beauty Salon Interior"
                  width={600}
                  height={400}
                  unoptimized
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-16 h-1 bg-[#d4af37] rounded-full mb-4"></div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-[#d4af37] to-[#2c1810] bg-clip-text text-transparent">
                  Professional Excellence
                </span>{" "}
                Meets Warm Hospitality
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                At Stella Beauty Salon, we believe every visit should leave you feeling confident and beautiful. Located in the heart of Dubai Silicon Oasis, our team of expert stylists like Sam and Pam combine professional expertise with a friendly, welcoming atmosphere.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Expert stylists who suggest perfect cuts for your face shape",
                  "Professional yet friendly atmosphere with great music", 
                  "Outstanding service across hair and beauty treatments",
                  "Makes customers feel confident and happy every visit",
                  "Talented team including specialists Sam and Pam"
                ].map((benefit, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <HiOutlineCheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">337+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37]">4.4★</div>
                  <div className="text-gray-600">Average Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-white"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Frequently Asked Questions
            </motion.h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "Do your stylists help choose the right hairstyle for my face?",
                answer: "Absolutely! Our expert stylists like Sam specialize in suggesting hairstyles that perfectly suit your face shape and lifestyle. We take the time to understand what works best for you."
              },
              {
                question: "What services do you offer besides haircuts?",
                answer: "We offer a full range of beauty services including professional haircuts, pedicures, and other beauty treatments. Our talented team ensures outstanding results across all services."
              },
              {
                question: "How can I book an appointment?",
                answer: "Simply call us at +971 4 333 9080 to book your appointment. We're open until 10 PM and located in Dubai Silicon Oasis for your convenience."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HiOutlineChevronDown className="w-5 h-5 text-gray-500" />
                  </motion.div>
                </button>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: expandedFaq === index ? "auto" : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 bg-white border-t border-gray-100">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Location & Contact */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-gray-50"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
            >
              Visit Our Salon
            </motion.h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Located in the heart of Dubai Silicon Oasis, we're easily accessible and ready to welcome you.
            </p>
          </div>

          <div className="lg:grid lg:grid-cols-2 lg:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 lg:mb-0"
            >
              <div className="rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-100 to-gray-200 h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.1234567890!2d55.3739058!3d25.1204621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA3JzEzLjciTiA1NcKwMjInMjYuMSJF!5e0!3m2!1sen!2sae!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Stella Beauty Salon Location"
                ></iframe>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HiOutlineMapPin className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Silicon Gates - 1 Bldg 1st Floor<br />
                    Nadd Hessa - Dubai Silicon Oasis<br />
                    Dubai - United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HiOutlinePhone className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                  <a href="tel:+97143339080" className="text-[#d4af37] font-semibold hover:underline">
                    +971 4 333 9080
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <HiOutlineClock className="w-6 h-6 text-[#d4af37]" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
                  <p className="text-gray-600">Open Daily until 10:00 PM</p>
                </div>
              </div>

              <motion.a
                href="https://maps.google.com/?q=Dubai+Silicon+Oasis+Stella+Beauty+Salon"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-[#2c1810] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                <HiOutlineArrowRight className="w-5 h-5" />
                Get Directions
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Final CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-[#d4af37] to-[#2c1810]"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-white"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Ready for Your Perfect Look?
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mb-8 text-white/90">
              Join hundreds of satisfied clients who trust our expert stylists. Book your appointment today and experience the difference professional care makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+97143339080"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-white text-[#2c1810] px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <HiOutlinePhone className="w-5 h-5" />
                Call +971 4 333 9080
              </motion.a>
              <motion.a
                href="https://wa.me/97143339080"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.56-.01-.188 0-.669.25-.669.25s-.7.75-.7 1.5c0 .75.8 2.4.8 2.4s2.4 4.2 6.4 5.2c4 1 4.7.8 5.5.7.8-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3z"/>
                </svg>
                WhatsApp Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
        <div className="flex gap-3">
          <a
            href="tel:+97143339080"
            className="flex-1 bg-[#2c1810] text-white py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2"
          >
            <HiOutlinePhone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://wa.me/97143339080"
            className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.56-.01-.188 0-.669.25-.669.25s-.7.75-.7 1.5c0 .75.8 2.4.8 2.4s2.4 4.2 6.4 5.2c4 1 4.7.8 5.5.7.8-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </div>

      {/* Spacer for mobile bottom bar */}
      <div className="pb-20 lg:pb-0"></div>
    </div>
  )
}