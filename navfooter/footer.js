"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaHandshake,
  FaArrowRight
} from 'react-icons/fa';
import { 
  MdVerified, 
  MdSecurity 
} from 'react-icons/md';
import { 
  RiShieldCheckLine 
} from 'react-icons/ri';

const BizzABCFooter = () => {
  const currentYear = new Date().getFullYear();

  // Quick links data
  const quickLinks = [
    { name: "About Us", href: "#" },
    { name: "How It Works", href: "#" },
    { name: "Seller Registration", href: "#" },
    { name: "Buyer Registration", href: "#" },
    { name: "Categories", href: "#" },
    { name: "Blog", href: "#" }
  ];

  // Support links data
  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "FAQs", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Return Policy", href: "#" }
  ];

  // Contact info data
  const contactInfo = [
    { 
      icon: <FaMapMarkerAlt className="text-blue-600" />, 
      text: "123 Business Hub, Andheri East, Mumbai - 400093, India"
    },
    { 
      icon: <FaPhoneAlt className="text-purple-600" />, 
      text: "+91 98765 43210"
    },
    { 
      icon: <FaEnvelope className="text-amber-600" />, 
      text: "support@bizzabc.com"
    },
    { 
      icon: <FaClock className="text-emerald-600" />, 
      text: "Mon - Sat: 9:00 AM - 8:00 PM"
    }
  ];

  // Social media links
  const socialLinks = [
    { icon: <FaFacebookF />, href: "#", color: "bg-blue-600", label: "Facebook" },
    { icon: <FaTwitter />, href: "#", color: "bg-sky-500", label: "Twitter" },
    { icon: <FaLinkedinIn />, href: "#", color: "bg-blue-700", label: "LinkedIn" },
    { icon: <FaInstagram />, href: "#", color: "bg-pink-600", label: "Instagram" },
    { icon: <FaYoutube />, href: "#", color: "bg-red-600", label: "YouTube" }
  ];

  // Trust badges
  const trustBadges = [
    { icon: <MdVerified className="text-2xl" />, text: "ISO 27001 Certified" },
    { icon: <MdSecurity className="text-2xl" />, text: "SSL Secure" },
    { icon: <RiShieldCheckLine className="text-2xl" />, text: "100% Verified" }
  ];

  return (
    <footer className="bg-gray-200 text-gray-900 border-t border-gray-200">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Footer Top - Newsletter */}
        <motion.div 
          className="mb-16 p-8 rounded-2xl bg-gradient-to-r from-blue-50 via-purple-50 to-amber-50 relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200 rounded-full opacity-20"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Stay <span className="text-blue-600">Updated</span>
              </h3>
              <p className="text-gray-600 max-w-lg">
                Subscribe to our newsletter for the latest updates, offers, and business insights
              </p>
            </div>
            
            <div className="w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 w-full sm:w-80"
                />
                <motion.button 
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe <FaArrowRight />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Company Info - 3 columns */}
          <motion.div 
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
                BizzABC
              </span>
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              India's fastest growing B2B marketplace connecting verified sellers with genuine buyers. 
              We're building a trusted ecosystem for businesses to grow and succeed together.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 mb-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-blue-600">{badge.icon}</span>
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 ${social.color} text-white rounded-lg flex items-center justify-center hover:shadow-lg transition-shadow duration-300`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links - 2 columns */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a 
                    href={link.href} 
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-blue-600 rounded-full"></span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links - 2 columns */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a 
                    href={link.href} 
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-purple-600 rounded-full"></span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info - 3 columns */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Contact Us</h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0">{item.icon}</span>
                  <span className="text-gray-600">{item.text}</span>
                </li>
              ))}
            </ul>

            {/* Download App Section */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Download App</h4>
              <div className="flex gap-3">
                <motion.a 
                  href="#" 
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 transition-colors duration-300 flex items-center gap-2"
                  whileHover={{ y: -2 }}
                >
                  <FaHandshake />
                  App Store
                </motion.a>
                <motion.a 
                  href="#" 
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-800 transition-colors duration-300 flex items-center gap-2"
                  whileHover={{ y: -2 }}
                >
                  <FaHandshake />
                  Google Play
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <motion.div 
          className="pt-8 mt-8 border-t border-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-600 text-sm">
              © {currentYear} BizzABC. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">We Accept:</span>
              <div className="flex gap-2">
                <img src="https://cdn.jsdelivr.net/gh/creativetimofficial/public-assets/logo-visa.png" alt="Visa" className="h-6" />
                <img src="https://cdn.jsdelivr.net/gh/creativetimofficial/public-assets/logo-mastercard.png" alt="Mastercard" className="h-6" />
                <img src="https://cdn.jsdelivr.net/gh/creativetimofficial/public-assets/logo-rupay.png" alt="RuPay" className="h-6" />
                <img src="https://cdn.jsdelivr.net/gh/creativetimofficial/public-assets/logo-paypal.png" alt="PayPal" className="h-6" />
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-300">
                Sitemap
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-purple-600 transition-colors duration-300">
                Privacy
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-amber-600 transition-colors duration-300">
                Terms
              </a>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center md:text-left">
            <p className="text-xs text-gray-500">
              *By using BizzABC, you agree to our Terms of Service and Privacy Policy. 
              All transactions are secure and encrypted. For any assistance, contact our 24/7 support team.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Floating Back to Top Button (Optional) */}
      <motion.button 
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <FaArrowRight className="rotate-[-90deg]" />
      </motion.button>
    </footer>
  );
};

export default BizzABCFooter;