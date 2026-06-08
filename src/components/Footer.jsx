import Link from 'next/link'
import { HiOutlinePhone, HiOutlineMapPin, HiOutlineClock } from 'react-icons/hi2'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 pb-20 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Stella Beauty Salon</h3>
              <div className="w-12 h-1 bg-[#d4af37] rounded-full mb-3"></div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Where perfect hair meets professional care. Expert stylists creating amazing looks in Dubai Silicon Oasis.
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Home
              </Link>
              <Link href="/services" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Services
              </Link>
              <Link href="/gallery" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Gallery
              </Link>
              <Link href="/team" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Our Team
              </Link>
              <Link href="/booking" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Book Now
              </Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <HiOutlinePhone className="w-4 h-4 text-[#d4af37] mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+97143339080" className="text-gray-400 hover:text-white transition-colors text-sm">
                    +971 4 333 9080
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <HiOutlineMapPin className="w-4 h-4 text-[#d4af37] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Silicon Gates - 1 Bldg 1st Floor<br />
                    Dubai Silicon Oasis, Dubai
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <HiOutlineClock className="w-4 h-4 text-[#d4af37] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Open · Closes 10 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-gray-400 text-sm">
            © 2024 Stella Beauty Salon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}