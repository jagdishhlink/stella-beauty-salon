'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiOutlinePhone, HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Our Team', href: '/team' },
    { name: 'Contact', href: '/contact' }
  ]

  const isActive = (href) => pathname === href

  return (
    <header className="fixed top-0 w-full bg-[#2c1810] shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                Stella Beauty
                <div className="text-xs sm:text-sm text-[#2c1810] font-medium">
                  Professional Salon
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-[#2c1810] text-white'
                    : 'text-white hover:bg-[#1a1a1a]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+97143339080"
              className="flex items-center space-x-2 text-white hover:text-[#2c1810] transition-colors"
            >
              <HiOutlinePhone className="w-4 h-4" />
              <span className="text-sm font-medium">+971 4 333 9080</span>
            </a>
            <Link
              href="/booking"
              className="bg-[#2c1810] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#3d2318] transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-3 text-white hover:text-[#2c1810] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <HiOutlineXMark className="w-6 h-6" />
            ) : (
              <HiOutlineBars3 className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1a1a1a] border-t shadow-lg">
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-3 py-3.5 text-base font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-[#2c1810] text-white'
                    : 'text-white hover:bg-[#1a1a1a]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <a
                href="tel:+97143339080"
                className="flex items-center justify-center w-full bg-[#2c1810] text-white px-4 py-4 rounded-lg text-base font-medium hover:bg-[#3d2318] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <HiOutlinePhone className="w-5 h-5 mr-2" />
                Call +971 4 333 9080
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}