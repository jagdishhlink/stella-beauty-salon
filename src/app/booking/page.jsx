'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { HiOutlinePhone, HiOutlineClock, HiOutlineCalendarDays, HiOutlineCheckCircle, HiOutlineStar, HiOutlineUserGroup, HiOutlineSparkles, HiOutlineHeart } from 'react-icons/hi2'

export default function BookingPage() {
  const [selectedService, setSelectedService] = useState('')
  const [selectedStylist, setSelectedStylist] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  })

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

  const services = [
    { name: 'Expert Haircut & Style', duration: '60 min', price: 'AED 120' },
    { name: 'Hair Color & Highlights', duration: '120 min', price: 'AED 200' },
    { name: 'Premium Pedicure', duration: '45 min', price: 'AED 80' },
    { name: 'Manicure & Nail Art', duration: '60 min', price: 'AED 90' },
    { name: 'Hair Treatment', duration: '90 min', price: 'AED 150' },
    { name: 'Bridal Package', duration: '180 min', price: 'AED 400' }
  ]

  const stylists = [
    { name: 'Sam', specialty: 'Expert Haircuts & Styling', rating: 5.0, reviews: 89 },
    { name: 'Pam', specialty: 'Hair Color & Treatments', rating: 4.9, reviews: 76 },
    { name: 'Maya', specialty: 'Nail Art & Pedicures', rating: 4.8, reviews: 52 }
  ]

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleBookNow = () => {
    const message = `Hi! I'd like to book an appointment:
    
Service: ${selectedService}
Stylist: ${selectedStylist}
Date: ${selectedDate}
Time: ${selectedTime}

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Notes: ${formData.notes}

Please confirm availability. Thank you!`
    
    const whatsappUrl = `https://wa.me/971433339080?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleCallNow = () => {
    window.location.href = 'tel:+97143339080'
  }

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#d4af37] to-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 to-gray-900/40"></div>
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
          <Image
            src="/images/business-2.jpg"
            alt="Stella Beauty Salon Interior"
            fill
            className="object-cover opacity-30"
            unoptimized
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-2 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <HiOutlineSparkles className="w-4 h-4 mr-2" />
              4.4★ Rated | 337+ Happy Customers
            </motion.div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Book Your Perfect Look
              <span className="block bg-gradient-to-r from-[#f8f5f1] to-white bg-clip-text text-transparent">
                Today
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Schedule your appointment with our expert stylists and experience outstanding service that makes you feel confident and happy every time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Booking Options */}
      <section className="py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <motion.button
              onClick={handleCallNow}
              className="bg-[#2c1810] text-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <HiOutlinePhone className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Call Now</h3>
              <p className="text-white/80 mb-3">Speak directly with our team</p>
              <p className="text-lg font-semibold">+971 4 333 9080</p>
            </motion.button>

            <motion.div
              className="bg-gradient-to-br from-[#f8f5f1] to-white p-6 sm:p-8 rounded-2xl shadow-lg border-2 border-[#d4af37]/20"
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center">
                  <HiOutlineCalendarDays className="w-6 h-6 text-[#d4af37]" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c1810] mb-2">Online Booking</h3>
              <p className="text-gray-600 mb-3">Complete the form below</p>
              <p className="text-sm text-[#d4af37] font-medium">↓ Continue Below ↓</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-4">
              Schedule Your Appointment
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Choose your preferred service, stylist, and time. We'll confirm your booking via WhatsApp.
            </p>
          </motion.div>

          <motion.div {...staggerContainer} className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10">
            {/* Service Selection */}
            <motion.div {...staggerItem} className="mb-8">
              <label className="block text-lg font-semibold text-[#2c1810] mb-4">
                Select Your Service
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedService(service.name)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                      selectedService === service.name
                        ? 'border-[#d4af37] bg-[#d4af37]/5'
                        : 'border-gray-200 hover:border-[#d4af37]/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h4 className="font-semibold text-[#2c1810] mb-1">{service.name}</h4>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{service.duration}</span>
                      <span className="font-medium text-[#d4af37]">{service.price}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Stylist Selection */}
            <motion.div {...staggerItem} className="mb-8">
              <label className="block text-lg font-semibold text-[#2c1810] mb-4">
                Choose Your Stylist
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stylists.map((stylist, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedStylist(stylist.name)}
                    className={`p-4 rounded-xl border-2 text-center transition-all duration-300 ${
                      selectedStylist === stylist.name
                        ? 'border-[#d4af37] bg-[#d4af37]/5'
                        : 'border-gray-200 hover:border-[#d4af37]/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h4 className="font-semibold text-[#2c1810] mb-1">{stylist.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{stylist.specialty}</p>
                    <div className="flex items-center justify-center text-sm">
                      <HiOutlineStar className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-medium">{stylist.rating}</span>
                      <span className="text-gray-500 ml-1">({stylist.reviews})</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Date & Time Selection */}
            <motion.div {...staggerItem} className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-semibold text-[#2c1810] mb-4">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-[#2c1810] mb-4">
                    Select Time
                  </label>
                  <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    {timeSlots.map((time, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm rounded-lg border transition-all duration-300 ${
                          selectedTime === time
                            ? 'border-[#d4af37] bg-[#d4af37] text-white'
                            : 'border-gray-200 hover:border-[#d4af37]/50'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {time}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div {...staggerItem} className="mb-8">
              <h3 className="text-lg font-semibold text-[#2c1810] mb-4">Your Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="p-4 border-2 border-gray-200 rounded-xl focus:border-[#d4af37] focus:outline-none transition-colors"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="p-4 border-2 border-gray-200 rounded-xl focus:border-[#d4af37] focus:outline-none transition-colors"
                  required
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-[#d4af37] focus:outline-none transition-colors mb-4"
              />
              <textarea
                name="notes"
                placeholder="Special requests or notes (optional)"
                rows="3"
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-[#d4af37] focus:outline-none transition-colors resize-none"
              ></textarea>
            </motion.div>

            {/* Book Button */}
            <motion.button
              onClick={handleBookNow}
              disabled={!selectedService || !selectedStylist || !selectedDate || !selectedTime || !formData.name || !formData.phone}
              className="w-full bg-[#2c1810] text-white py-4 px-8 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              {...staggerItem}
            >
              Book Your Perfect Look Today
            </motion.button>

            <p className="text-center text-sm text-gray-500 mt-4">
              * We'll confirm your appointment via WhatsApp within 30 minutes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Booking */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-4">
              Why Book With Stella Beauty?
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto"></div>
          </motion.div>

          <motion.div {...staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: HiOutlineCheckCircle,
                title: 'Quick Confirmation',
                description: 'Get instant booking confirmation via WhatsApp within 30 minutes of your request.'
              },
              {
                icon: HiOutlineUserGroup,
                title: 'Expert Stylists',
                description: 'Choose from our talented team including Sam and Pam, each with specialized expertise.'
              },
              {
                icon: HiOutlineClock,
                title: 'Flexible Hours',
                description: 'We\'re open until 10 PM daily to accommodate your busy schedule.'
              },
              {
                icon: HiOutlineStar,
                title: '4.4★ Rated Service',
                description: 'Join 337+ satisfied customers who always leave feeling confident and happy.'
              },
              {
                icon: HiOutlineHeart,
                title: 'Personalized Care',
                description: 'Our stylists suggest hairstyles that perfectly suit your face shape and lifestyle.'
              },
              {
                icon: HiOutlineSparkles,
                title: 'Great Atmosphere',
                description: 'Enjoy our salon\'s great music and friendly, professional atmosphere.'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
                variants={staggerItem}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-[#2c1810] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#f8f5f1] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c1810] mb-4">
              What Our Customers Say
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Real reviews from happy customers who trust us with their perfect look.
            </p>
          </motion.div>

          <motion.div {...staggerContainer} className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: 'Ravindi Perera',
                rating: 5,
                text: 'Sam is honestly amazing! She\'s really good at what she does — professional, friendly, and always makes my hair look perfect every time. I always leave feeling confident and happy.',
                highlight: 'always makes my hair look perfect'
              },
              {
                name: 'Q WeQ',
                rating: 5,
                text: 'Guys, I\'m in love! Pam did a great job! I\'ll definitely come back! And salon has great music and atmosphere too',
                highlight: 'great music and atmosphere'
              },
              {
                name: 'Hasinie Bulusu',
                rating: 5,
                text: 'Sam was so friendly and very professional. She suggested the hairstyle that would suit my face. Her work was outstanding.',
                highlight: 'suggested the hairstyle that would suit my face'
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                variants={staggerItem}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <HiOutlineStar
                      key={i}
                      className="w-5 h-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  "{review.text}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-[#2c1810]">{review.name}</p>
                  <p className="text-sm text-[#d4af37] mt-1">✨ {review.highlight}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#2c1810] to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Book Your Perfect Look?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of satisfied customers who trust Stella Beauty Salon for outstanding service and perfect results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleCallNow}
                className="bg-white text-[#2c1810] px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Call +971 4 333 9080
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('input[type="date"]')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#d4af37] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Complete Booking Form
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}