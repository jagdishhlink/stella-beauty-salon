'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { HiOutlineSparkles, HiOutlineHeart, HiOutlineCheckCircle, HiOutlineStar, HiOutlineArrowRight, HiOutlineClock, HiOutlineUserGroup } from 'react-icons/hi2'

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

export default function Services() {
  const services = [
    {
      category: "Hair Services",
      icon: <HiOutlineSparkles className="w-6 h-6" />,
      color: "from-[#d4af37] to-yellow-600",
      services: [
        { name: "Expert Hair Cut & Styling", description: "Professional cuts tailored to your face shape by our skilled stylists", price: "From AED 80", duration: "45 mins" },
        { name: "Hair Color & Highlights", description: "Premium coloring services with high-quality products", price: "From AED 150", duration: "90 mins" },
        { name: "Hair Wash & Blow Dry", description: "Relaxing wash with professional styling", price: "From AED 60", duration: "30 mins" },
        { name: "Hair Treatments", description: "Nourishing treatments for healthy, beautiful hair", price: "From AED 120", duration: "60 mins" },
        { name: "Bridal Hair Styling", description: "Special occasion styling for your perfect day", price: "From AED 200", duration: "90 mins" }
      ]
    },
    {
      category: "Nail Care",
      icon: <HiOutlineHeart className="w-6 h-6" />,
      color: "from-pink-400 to-rose-600",
      services: [
        { name: "Classic Pedicure", description: "Relaxing foot care with nail shaping and polish", price: "From AED 70", duration: "45 mins" },
        { name: "Manicure & Polish", description: "Complete hand care with beautiful nail art options", price: "From AED 50", duration: "30 mins" },
        { name: "Gel Polish Application", description: "Long-lasting gel polish for perfect nails", price: "From AED 80", duration: "45 mins" },
        { name: "Nail Art & Design", description: "Creative nail designs by our talented artists", price: "From AED 100", duration: "60 mins" }
      ]
    },
    {
      category: "Beauty Treatments",
      icon: <HiOutlineSparkles className="w-6 h-6" />,
      color: "from-purple-400 to-indigo-600",
      services: [
        { name: "Facial Treatments", description: "Rejuvenating facials for glowing skin", price: "From AED 120", duration: "60 mins" },
        { name: "Eyebrow Shaping", description: "Professional eyebrow threading and shaping", price: "From AED 40", duration: "20 mins" },
        { name: "Makeup Application", description: "Professional makeup for special occasions", price: "From AED 150", duration: "45 mins" },
        { name: "Skin Consultation", description: "Personalized skincare advice and treatment plans", price: "Complimentary", duration: "15 mins" }
      ]
    }
  ]

  const packageDeals = [
    {
      name: "Complete Makeover Package",
      description: "Hair cut, color, manicure, and makeup application",
      originalPrice: "AED 480",
      packagePrice: "AED 380",
      savings: "AED 100",
      duration: "3 hours",
      popular: true
    },
    {
      name: "Bridal Beauty Package",
      description: "Complete bridal preparation with hair, makeup, and nails",
      originalPrice: "AED 600",
      packagePrice: "AED 480",
      savings: "AED 120",
      duration: "4 hours",
      popular: false
    },
    {
      name: "Relaxation Package",
      description: "Hair treatment, facial, and pedicure for total relaxation",
      originalPrice: "AED 350",
      packagePrice: "AED 280",
      savings: "AED 70",
      duration: "2.5 hours",
      popular: false
    }
  ]

  const whyChooseUs = [
    { icon: <HiOutlineUserGroup className="w-8 h-8" />, title: "Expert Stylists", description: "Talented professionals like Sam and Pam with proven expertise" },
    { icon: <HiOutlineCheckCircle className="w-8 h-8" />, title: "Face Shape Analysis", description: "We suggest hairstyles that perfectly suit your face and lifestyle" },
    { icon: <HiOutlineHeart className="w-8 h-8" />, title: "Great Atmosphere", description: "Friendly service with great music in a welcoming environment" },
    { icon: <HiOutlineStar className="w-8 h-8" />, title: "Outstanding Results", description: "4.4★ rating from 337+ satisfied customers who return again" }
  ]

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37] to-gray-800">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 to-gray-900/60"></div>
        </div>
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
          <Image
            src="/images/business-6.jpg"
            alt="Stella Beauty Salon Services"
            fill
            className="object-cover opacity-20"
            unoptimized
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <HiOutlineSparkles className="w-5 h-5 text-[#f8f5f1] mr-2" />
              <span className="text-sm font-medium text-white">Professional Beauty Services</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
              Expert Beauty Services
              <span className="block bg-gradient-to-r from-[#f8f5f1] to-yellow-200 bg-clip-text text-transparent">
                Tailored Just for You
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              From expert haircuts to relaxing pedicures, our talented team delivers outstanding results across all our beauty services. We suggest styles that perfectly suit your face shape and lifestyle.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+97143339080"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#2c1810] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                whileTap={{ scale: 0.95 }}
              >
                Book Your Perfect Look Today
                <HiOutlineArrowRight className="w-5 h-5 ml-2" />
              </motion.a>
              
              <motion.div
                className="inline-flex items-center justify-center px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                <HiOutlineStar className="w-5 h-5 text-yellow-400 mr-2" />
                4.4★ Rated by 337+ Customers
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <div className="inline-flex items-center bg-[#2c1810]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full mb-4">
              <HiOutlineSparkles className="w-4 h-4 mr-2" />
              Our Services
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Beauty Solutions
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional services delivered by talented stylists who care about making you look and feel amazing
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {services.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                variants={staggerItem}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.2 }}
              >
                <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold">{category.category}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {category.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-900">{service.name}</h4>
                          <span className="text-[#d4af37] font-bold text-sm">{service.price}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <HiOutlineClock className="w-4 h-4 mr-1" />
                          {service.duration}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Package Deals */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <div className="inline-flex items-center bg-[#2c1810]/10 text-[#2c1810] text-sm px-3 py-1 rounded-full mb-4">
              <HiOutlineHeart className="w-4 h-4 mr-2" />
              Special Packages
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Save More with Our Packages
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Combine multiple services and save money while experiencing our complete beauty transformation
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {packageDeals.map((pkg, index) => (
              <motion.div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg border-2 overflow-hidden ${
                  pkg.popular ? 'border-[#d4af37]' : 'border-gray-100'
                }`}
                variants={staggerItem}
                whileHover={{ y: -5, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}
                transition={{ duration: 0.3 }}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-[#d4af37] text-white px-4 py-1 text-sm font-semibold rounded-bl-xl">
                    Most Popular
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{pkg.name}</h3>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-[#2c1810]">{pkg.packagePrice}</span>
                      <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                    </div>
                    <div className="inline-flex items-center bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                      Save {pkg.savings}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-600 mb-6">
                    <HiOutlineClock className="w-5 h-5 mr-2" />
                    Duration: {pkg.duration}
                  </div>
                  
                  <motion.a
                    href="tel:+97143339080"
                    className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      pkg.popular 
                        ? 'bg-[#2c1810] text-white shadow-lg hover:shadow-xl' 
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    Book This Package
                    <HiOutlineArrowRight className="w-4 h-4 ml-2" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Stella Beauty Salon?
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference that makes our customers return again and again
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {whyChooseUs.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={staggerItem}
              >
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#2c1810]">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Your Beauty Journey with Us
            </h2>
            <div className="w-16 h-1 bg-white rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              From consultation to stunning results, here's what to expect during your visit
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              { step: "1", title: "Consultation", description: "We discuss your needs and suggest styles that suit your face shape" },
              { step: "2", title: "Service Planning", description: "Our experts create a personalized service plan just for you" },
              { step: "3", title: "Professional Treatment", description: "Skilled stylists deliver outstanding results with premium products" },
              { step: "4", title: "Perfect Results", description: "Leave feeling confident and happy with your amazing new look" }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={staggerItem}
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-200">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <div className="relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 sm:p-12">
              <Image
                src="/images/business-7.jpg"
                alt="Book appointment at Stella Beauty Salon"
                fill
                className="object-cover opacity-20"
                unoptimized
              />
              
              <div className="relative">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                  Ready for Your Perfect Look?
                </h2>
                <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
                  Join 337+ satisfied customers who trust our talented stylists. Call now to book your appointment and experience outstanding service.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="tel:+97143339080"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#2c1810] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    whileTap={{ scale: 0.95 }}
                  >
                    Call +971 4 333 9080
                    <HiOutlineArrowRight className="w-5 h-5 ml-2" />
                  </motion.a>
                  
                  <Link href="/booking">
                    <motion.div
                      className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-200"
                      whileTap={{ scale: 0.95 }}
                    >
                      View All Services
                    </motion.div>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}