"use client"
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaEnvelope,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaHeadset,
  FaInfoCircle,
  FaPhone,
  FaUser,
  FaSignOutAlt,
  FaTachometerAlt,
  FaStore,
  FaHome,
  FaBuilding,
  FaFileAlt,
  FaHandshake,
  FaBoxOpen,
  FaUsers,
  FaStar,
  FaBullhorn,
  FaChartLine
} from 'react-icons/fa';
import { 
  MdVerified,
  MdDashboard
} from 'react-icons/md';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const BizzABCNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [userInitial, setUserInitial] = useState('');
  const [userName, setUserName] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();
  const hasFetched = useRef(false);

  // Function to fetch user data from API
  const fetchUserData = async () => {
    if (hasFetched.current) {
      console.log('Already fetched, skipping...');
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching user data...');
      
      // Try to fetch buyer data first
      const buyerResponse = await fetch('/api/authbackend/buyer/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });
      
      if (buyerResponse.ok) {
        const data = await buyerResponse.json();
        console.log('Buyer data:', data);
        if (data.success && data.user) {
          setIsLoggedIn(true);
          setUserType('buyer');
          setUserName(data.user.name);
          setUserInitial(data.user.name.charAt(0).toUpperCase());
          
          localStorage.setItem('userType', 'buyer');
          localStorage.setItem('userName', data.user.name);
          localStorage.setItem('userId', data.user.id);
          hasFetched.current = true;
          return;
        }
      }
      
      // If not buyer, try seller
      const sellerResponse = await fetch('/api/authbackend/seller/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });
      
      if (sellerResponse.ok) {
        const data = await sellerResponse.json();
        console.log('Seller data:', data);
        if (data.success && data.user) {
          setIsLoggedIn(true);
          setUserType('seller');
          setUserName(data.user.companyName || data.user.name);
          setUserInitial((data.user.companyName || data.user.name).charAt(0).toUpperCase());
          
          localStorage.setItem('userType', 'seller');
          localStorage.setItem('userName', data.user.companyName || data.user.name);
          localStorage.setItem('userId', data.user.id);
          hasFetched.current = true;
          return;
        }
      }
      
      // If no user found, check localStorage as fallback
      const savedType = localStorage.getItem('userType');
      const savedName = localStorage.getItem('userName');
      
      if (savedType && savedName) {
        setIsLoggedIn(true);
        setUserType(savedType);
        setUserName(savedName);
        setUserInitial(savedName.charAt(0).toUpperCase());
      } else {
        setIsLoggedIn(false);
        setUserType(null);
        setUserInitial('');
        setUserName('');
      }
      hasFetched.current = true;
      
    } catch (error) {
      console.error('Error fetching user data:', error);
      setIsLoggedIn(false);
      setUserType(null);
      setUserInitial('');
      setUserName('');
      hasFetched.current = true;
    } finally {
      setLoading(false);
    }
  };

  // Check authentication only once on mount
  useEffect(() => {
    fetchUserData();
  }, []);

  // Check if mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isOpen && !e.target.closest('.mobile-menu') && !e.target.closest('.menu-button')) {
        setIsOpen(false);
      }
      if (showDropdown && !e.target.closest('.user-dropdown') && !e.target.closest('.user-button')) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen, showDropdown]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    
    try {
      const response = await fetch('/api/authbackend/logout', {
        method: 'POST',
        credentials: 'include'
      });
      
      if (response.ok) {
        console.log('Logout successful');
      } else {
        console.error('Logout API failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    // Clear localStorage
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
    localStorage.removeItem('userId');
    
    // Reset state
    setIsLoggedIn(false);
    setUserType(null);
    setUserInitial('');
    setUserName('');
    setShowDropdown(false);
    setIsOpen(false);
    hasFetched.current = false;
    
    setTimeout(() => {
      setIsLoggingOut(false);
      router.push('/');
    }, 100);
  };

  const handleNavigation = (path) => {
    router.push(path);
    setIsOpen(false);
    setShowDropdown(false);
  };

  // Get navigation items based on user type
  const getNavItems = () => {
    // For logged-in buyers
    if (isLoggedIn && userType === 'buyer') {
      return [
        { name: 'Dashboard', path: '/buyer/dashboard', icon: MdDashboard, color: 'blue', description: 'View dashboard' },
        { name: 'Suppliers', path: '/buyer/suppliers', icon: FaBuilding, color: 'green', description: 'Find suppliers' },
        { name: 'Quotations', path: '/buyer/quotations', icon: FaFileAlt, color: 'purple', description: 'Manage quotations' },
        { name: 'Contact Us', path: '/navinformation/contactus', icon: FaPhone, color: 'orange', description: 'Get in touch' }
      ];
    }
    
    // For logged-in sellers - Matches seller dashboard navigation
    if (isLoggedIn && userType === 'seller') {
      return [
        { name: 'Overview', path: '/seller/dashboard', icon: MdDashboard, color: 'purple', description: 'Dashboard overview' },
        { name: 'Products', path: '/seller/products', icon: FaBoxOpen, color: 'blue', description: 'Manage products' },
        { name: 'Quotations', path: '/seller/quotations', icon: FaFileAlt, color: 'green', description: 'View quotations' },
        { name: 'Clients', path: '/seller/clients', icon: FaUsers, color: 'orange', description: 'Connected clients' },
        { name: 'Reviews', path: '/seller/reviews', icon: FaStar, color: 'yellow', description: 'Customer reviews' },
        { name: 'Announcements', path: '/seller/announcements', icon: FaBullhorn, color: 'red', description: 'Post announcements' },
        { name: 'Contact Us', path: '/navinformation/contactus', icon: FaPhone, color: 'gray', description: 'Get in touch' }
      ];
    }
    
    // For non-logged in users
    return [
      { name: 'About Us', path: '/navinformation/aboutus', icon: FaInfoCircle, color: 'blue', description: 'Learn about our mission' },
      { name: 'Contact Us', path: '/navinformation/contactus', icon: FaPhone, color: 'purple', description: 'Get in touch with us' },
      { name: 'Support', path: '/navinformation/support', icon: FaHeadset, color: 'amber', description: '24/7 customer support' }
    ];
  };

  // Don't show anything while loading
  if (loading) {
    return (
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex-shrink-0">
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
                BizzABC
              </span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  const navItems = getNavItems();

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            
            {/* Logo */}
            <motion.div 
              className="flex-shrink-0 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => {
                if (isLoggedIn && userType === 'buyer') {
                  router.push('/buyer/dashboard');
                } else if (isLoggedIn && userType === 'seller') {
                  router.push('/seller/dashboard');
                } else {
                  router.push('/');
                }
              }}
            >
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
                BizzABC
              </span>
            </motion.div>

            {/* Desktop Navigation Items */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const colorClasses = {
                  blue: 'hover:text-blue-600',
                  purple: 'hover:text-purple-600',
                  amber: 'hover:text-amber-600',
                  green: 'hover:text-green-600',
                  orange: 'hover:text-orange-600',
                  yellow: 'hover:text-yellow-600',
                  red: 'hover:text-red-600',
                  gray: 'hover:text-gray-600'
                };
                
                return (
                  <motion.a 
                    key={item.name}
                    href={item.path}
                    className={`flex flex-col items-center text-gray-700 ${colorClasses[item.color]} transition-colors duration-300 group`}
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Icon className="text-xl xl:text-2xl group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-xs mt-1 font-medium">{item.name}</span>
                  </motion.a>
                );
              })}

              {/* Conditional Rendering based on Auth Status */}
              {!isLoggedIn ? (
                <motion.button 
                  className="px-5 xl:px-6 py-2 xl:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Link href="/authfrontend/signup" className="flex items-center gap-2">
                    <FaUserPlus className="text-base" />
                    Sign Up
                  </Link>
                </motion.button>
              ) : (
                <div className="relative">
                  <motion.button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="user-button flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-lg transition-all duration-300 focus:outline-none"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <span className="text-lg">{userInitial}</span>
                  </motion.button>

                  <AnimatePresence>
                    {showDropdown && (
                      <motion.div
                        className="user-dropdown absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
                          <p className="text-sm font-semibold text-gray-900">{userName}</p>
                          <p className="text-xs text-gray-600 capitalize">{userType}</p>
                        </div>
                        
                        <div className="py-2">
                          <button
                            onClick={() => handleNavigation(`/${userType}/profile`)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                          >
                            <FaUser className="text-gray-500" />
                            <span>My Profile</span>
                          </button>

                          <button
                            onClick={() => handleNavigation(`/${userType}/dashboard`)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                          >
                            {userType === 'seller' ? (
                              <FaStore className="text-gray-500" />
                            ) : (
                              <FaTachometerAlt className="text-gray-500" />
                            )}
                            <span>Dashboard</span>
                          </button>

                          <div className="border-t border-gray-200 my-1"></div>

                          <button
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200 disabled:opacity-50"
                          >
                            <FaSignOutAlt className="text-red-500" />
                            <span>{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Mobile Right Section */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="menu-button p-2 text-gray-700 hover:text-blue-600 transition-colors duration-300 rounded-lg hover:bg-gray-100 z-50 relative"
                aria-label="Toggle menu"
              >
                {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="mobile-menu lg:hidden bg-white border-t border-gray-200 shadow-lg fixed left-0 right-0 top-16 sm:top-20 z-40"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{ maxHeight: 'calc(100vh - 64px)', overflowY: 'auto' }}
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const colorClasses = {
                    blue: 'bg-blue-100 text-blue-600',
                    purple: 'bg-purple-100 text-purple-600',
                    amber: 'bg-amber-100 text-amber-600',
                    green: 'bg-green-100 text-green-600',
                    orange: 'bg-orange-100 text-orange-600',
                    yellow: 'bg-yellow-100 text-yellow-600',
                    red: 'bg-red-100 text-red-600',
                    gray: 'bg-gray-100 text-gray-600'
                  };
                  
                  return (
                    <motion.a 
                      key={item.name}
                      href={item.path}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                      whileHover={{ x: 5 }}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className={`w-10 h-10 ${colorClasses[item.color]} rounded-lg flex items-center justify-center`}>
                        <Icon className="text-xl" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.description}</div>
                      </div>
                    </motion.a>
                  );
                })}

                {!isLoggedIn ? (
                  <motion.button 
                    className="w-full mt-4 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsOpen(false);
                      router.push('/authfrontend/signup');
                    }}
                  >
                    <FaUserPlus className="text-lg" />
                    Sign Up
                  </motion.button>
                ) : (
                  <>
                    {/* User Info Card */}
                    <div className="mt-2 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                          {userInitial}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{userName}</p>
                          <p className="text-sm text-gray-600 capitalize">{userType}</p>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      onClick={() => handleNavigation(`/${userType}/profile`)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 w-full"
                      whileHover={{ x: 5 }}
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <FaUser className="text-xl text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">My Profile</div>
                        <div className="text-xs text-gray-500">View and edit profile</div>
                      </div>
                    </motion.button>

                    <motion.button
                      onClick={() => handleNavigation(`/${userType}/dashboard`)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 w-full"
                      whileHover={{ x: 5 }}
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        {userType === 'seller' ? (
                          <FaStore className="text-xl text-gray-600" />
                        ) : (
                          <FaTachometerAlt className="text-xl text-gray-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Dashboard</div>
                        <div className="text-xs text-gray-500">
                          {userType === 'seller' ? 'Manage your store' : 'View your activity'}
                        </div>
                      </div>
                    </motion.button>

                    {/* Logout Button */}
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLogout();
                      }}
                      disabled={isLoggingOut}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 transition-colors duration-300 w-full cursor-pointer relative z-50"
                      whileHover={{ x: 5 }}
                    >
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <FaSignOutAlt className="text-xl text-red-600" />
                      </div>
                      <div>
                        <div className="font-medium text-red-600">{isLoggingOut ? 'Logging out...' : 'Logout'}</div>
                        <div className="text-xs text-gray-500">Sign out of your account</div>
                      </div>
                    </motion.button>
                  </>
                )}

                <div className="pt-4 mt-2 border-t border-gray-200">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <FaEnvelope className="text-sm text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Email us</div>
                        <div className="font-medium">support@bizzabc.com</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <MdVerified className="text-blue-600 text-lg" />
                    <span className="text-xs text-gray-600">Trusted by 50,000+ businesses</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default BizzABCNavbar;