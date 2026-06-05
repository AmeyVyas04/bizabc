"use client"
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaHandshake, 
  FaShieldAlt, 
  FaStar, 
  FaUsers, 
  FaStore, 
  FaCheckCircle,
  FaQuoteRight,
  FaArrowRight ,
  FaRegSmile,
  FaTrophy,
  FaMedal,
  FaSearch,
  FaProductHunt,
  FaServicestack,
  FaBuilding,
  FaMapMarkerAlt,
  FaTag,
  FaIndustry,
  FaFilter,
  FaTimes,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import { 
  MdVerified, 
  MdSecurity,
  MdOutlineSupportAgent,
  MdLocationCity,
  MdPinDrop,
  MdExpandMore
} from 'react-icons/md';
import { 
  RiCustomerService2Line,
  RiShieldCheckLine,
  RiHeartLine,
  RiGovernmentLine
} from 'react-icons/ri';
import { 
  BsGraphUpArrow,
  BsBuilding,
  BsBriefcase,
  BsGeoAlt,
  BsPencilSquare,
  BsSliders
} from 'react-icons/bs';
import { 
  IoShieldCheckmarkOutline,
  IoPeopleOutline,
  IoBusinessOutline 
} from 'react-icons/io5';
import { HiOutlineOfficeBuilding } from 'react-icons/hi';

const BizzABC = () => {
  // State for search type
  const [searchType, setSearchType] = useState('product');
  
  // State for showing advanced filters - set to true by default
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(true);

  // State for product search
  const [productSearch, setProductSearch] = useState({
    keyword: '',
    brand: '',
    city: '',
    state: '',
    specifications: ''
  });

  // State for service search
  const [serviceSearch, setServiceSearch] = useState({
    keyword: '',
    city: '',
    state: '',
    pincode: '',
    sector: ''
  });

  // Handler for product search
  const handleProductSearch = (e) => {
    e.preventDefault();
    console.log('Searching products:', productSearch);
    
    const searchParams = {
      type: 'product',
      keyword: productSearch.keyword,
      filters: {
        brand: productSearch.brand,
        city: productSearch.city,
        state: productSearch.state,
        specifications: productSearch.specifications
      }
    };
    
    console.log('Product search params:', searchParams);
  };

  // Handler for service search
  const handleServiceSearch = (e) => {
    e.preventDefault();
    console.log('Searching services:', serviceSearch);
    
    const searchParams = {
      type: 'service',
      keyword: serviceSearch.keyword,
      filters: {
        city: serviceSearch.city,
        state: serviceSearch.state,
        pincode: serviceSearch.pincode,
        sector: serviceSearch.sector
      }
    };
    
    console.log('Service search params:', searchParams);
  };

  // Handle product search input changes
  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductSearch(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle service search input changes
  const handleServiceChange = (e) => {
    const { name, value } = e.target;
    setServiceSearch(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Clear product search
  const clearProductSearch = () => {
    setProductSearch({
      keyword: '',
      brand: '',
      city: '',
      state: '',
      specifications: ''
    });
  };

  // Clear service search
  const clearServiceSearch = () => {
    setServiceSearch({
      keyword: '',
      city: '',
      state: '',
      pincode: '',
      sector: ''
    });
  };

  // Smooth animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -40 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 1.3,
        ease: "easeOut"
      }
    }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 40 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 1.3,
        ease: "easeOut"
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const slowReveal = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { 
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  // Statistics data
  const statistics = [
    { 
      icon: <FaStore className="text-2xl sm:text-3xl" />, 
      value: "50,000+", 
      label: "Verified Sellers", 
      color: "from-blue-500 to-blue-600" 
    },
    { 
      icon: <FaUsers className="text-2xl sm:text-3xl" />, 
      value: "2M+", 
      label: "Active Buyers", 
      color: "from-purple-500 to-purple-600" 
    },
    { 
      icon: <FaStar className="text-2xl sm:text-3xl" />, 
      value: "98%", 
      label: "Satisfaction Rate", 
      color: "from-amber-500 to-amber-600" 
    },
    { 
      icon: <FaHandshake className="text-2xl sm:text-3xl" />, 
      value: "100K+", 
      label: "Monthly Deals", 
      color: "from-emerald-500 to-emerald-600" 
    }
  ];

  // Why choose us data
  const whyChooseUs = [
    {
      icon: <MdVerified className="text-3xl sm:text-4xl text-blue-600" />,
      title: "Verified Sellers",
      description: "100% verified suppliers with genuine business credentials",
      color: "blue"
    },
    {
      icon: <RiShieldCheckLine className="text-3xl sm:text-4xl text-purple-600" />,
      title: "Secure Payments",
      description: "End-to-end encrypted transactions with buyer protection",
      color: "purple"
    },
    {
      icon: <FaMedal className="text-3xl sm:text-4xl text-amber-600" />,
      title: "Quality Products",
      description: "Genuine products with quality assurance and certifications",
      color: "amber"
    },
    {
      icon: <IoPeopleOutline className="text-3xl sm:text-4xl text-emerald-600" />,
      title: "Direct Connect",
      description: "Connect directly with manufacturers and wholesalers",
      color: "emerald"
    },
    {
      icon: <RiCustomerService2Line className="text-3xl sm:text-4xl text-indigo-600" />,
      title: "24/7 Support",
      description: "Dedicated support team for seamless business experience",
      color: "indigo"
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Business Owner",
      company: "RK Enterprises",
      content: "BizABC transformed how we source products. Found reliable suppliers within days!",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=1",
      color: "blue"
    },
    {
      name: "Priya Sharma",
      role: "Procurement Manager",
      company: "City Mart",
      content: "The verification process gives us complete peace of mind. Highly recommended platform!",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=2",
      color: "purple"
    },
    {
      name: "Amit Patel",
      role: "Wholesale Distributor",
      company: "Patel Trading Co.",
      content: "Best B2B platform in India. Genuine buyers and excellent support team.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=3",
      color: "amber"
    }
  ];

  // Sector options for services
  const sectorOptions = [
    "Residential",
    "Commercial",
    "Industrial",
    "IT & Technology",
    "Healthcare",
    "Education",
    "Hospitality",
    "Retail",
    "Manufacturing",
    "Construction"
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Section 1: Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start mb-16 sm:mb-20">
          {/* Left side - Company Info */}
          <motion.div 
            className="text-left order-2 lg:order-1"
            variants={fadeInLeft}
            initial="initial"
            animate="animate"
          >
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4"
              variants={slowReveal}
              initial="initial"
              animate="animate"
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
                BizABC
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-2xl"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
            >
              Connecting Businesses, Creating Opportunities
            </motion.p>
            
            <motion.div 
              className="h-1 w-24 sm:w-32 bg-gradient-to-r from-blue-600 to-purple-600 mt-3 sm:mt-4 rounded-full"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 96, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            ></motion.div>

            {/* Search Type Toggle - Modern Tabs */}
            <motion.div 
              className="mt-8 sm:mt-10"
              variants={fadeInUp}
            >
              <div className="flex gap-1 bg-gray-100 p-1 rounded-2xl w-fit shadow-inner">
                <button
                  onClick={() => setSearchType('product')}
                  className={`px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-300 flex items-center gap-2 ${
                    searchType === 'product' 
                      ? 'bg-white text-blue-600 shadow-lg' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <FaProductHunt className="text-lg" />
                  <span>Products</span>
                </button>
                <button
                  onClick={() => setSearchType('service')}
                  className={`px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-300 flex items-center gap-2 ${
                    searchType === 'service' 
                      ? 'bg-white text-purple-600 shadow-lg' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <FaServicestack className="text-lg" />
                  <span>Services</span>
                </button>
              </div>
            </motion.div>

            {/* Product Search - Like Google Search Style */}
            {searchType === 'product' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-6 w-full max-w-2xl"
              >
                <form onSubmit={handleProductSearch}>
                  {/* Main Search Bar */}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaSearch className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                      type="text"
                      name="keyword"
                      value={productSearch.keyword}
                      onChange={handleProductChange}
                      placeholder="Search products by name, brand, or specifications..."
                      className="w-full pl-12 pr-24 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100 text-base transition-all shadow-lg hover:shadow-xl"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                      <button
                        type="button"
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                        className={`p-2 rounded-xl transition-all ${
                          showAdvancedFilters 
                            ? 'bg-blue-100 text-blue-600' 
                            : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        {showAdvancedFilters ? <FaChevronUp className="text-lg" /> : <FaFilter className="text-lg" />}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2"
                      >
                        <FaSearch className="text-sm" />
                        <span>Search</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Filters Chips */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><FaTag /> Popular:</span>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Wire
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Cement
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Steel Pipes
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Electrical
                    </button>
                  </div>

                  {/* Advanced Filters - Always Open by Default */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 p-5 bg-white rounded-2xl border border-gray-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-700 flex items-center gap-2">
                        <FaFilter className="text-blue-500" /> Filters
                      </h4>
                      <button
                        type="button"
                        onClick={clearProductSearch}
                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                      >
                        <FaTimes /> Clear all
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Brand Filter */}
                      <div className="relative">
                        <FaBuilding className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="brand"
                          value={productSearch.brand}
                          onChange={handleProductChange}
                          placeholder="Brand (e.g., Tata)"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                        />
                      </div>

                      {/* City Filter */}
                      <div className="relative">
                        <MdLocationCity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="city"
                          value={productSearch.city}
                          onChange={handleProductChange}
                          placeholder="City"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                        />
                      </div>

                      {/* State Filter */}
                      <div className="relative">
                        <RiGovernmentLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="state"
                          value={productSearch.state}
                          onChange={handleProductChange}
                          placeholder="State"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                        />
                      </div>

                      {/* Specifications */}
                      <div className="relative sm:col-span-2">
                        <BsPencilSquare className="absolute left-3 top-3 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="specifications"
                          value={productSearch.specifications}
                          onChange={handleProductChange}
                          placeholder="Specifications (e.g., 20mm thickness, 100m length)"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm"
                        />
                      </div>
                    </div>
                  </motion.div>
                </form>
              </motion.div>
            )}

            {/* Service Search - Like Google Search Style */}
            {searchType === 'service' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-6 w-full max-w-2xl"
              >
                <form onSubmit={handleServiceSearch}>
                  {/* Main Search Bar */}
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaSearch className="text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                    </div>
                    <input
                      type="text"
                      name="keyword"
                      value={serviceSearch.keyword}
                      onChange={handleServiceChange}
                      placeholder="Search services by name or type..."
                      className="w-full pl-12 pr-24 py-4 rounded-2xl border-2 border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 text-base transition-all shadow-lg hover:shadow-xl"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                      <button
                        type="button"
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                        className={`p-2 rounded-xl transition-all ${
                          showAdvancedFilters 
                            ? 'bg-purple-100 text-purple-600' 
                            : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        {showAdvancedFilters ? <FaChevronUp className="text-lg" /> : <FaFilter className="text-lg" />}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2"
                      >
                        <FaSearch className="text-sm" />
                        <span>Search</span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Filters Chips */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><FaTag /> Popular:</span>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Plumbing
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Electrical
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      Cleaning
                    </button>
                    <button type="button" className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                      IT Services
                    </button>
                  </div>

                  {/* Advanced Filters - Always Open by Default */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 p-5 bg-white rounded-2xl border border-gray-200 shadow-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium text-gray-700 flex items-center gap-2">
                        <FaFilter className="text-purple-500" /> Filters
                      </h4>
                      <button
                        type="button"
                        onClick={clearServiceSearch}
                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                      >
                        <FaTimes /> Clear all
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* City Filter */}
                      <div className="relative">
                        <MdLocationCity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="city"
                          value={serviceSearch.city}
                          onChange={handleServiceChange}
                          placeholder="City"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100 text-sm"
                        />
                      </div>

                      {/* State Filter */}
                      <div className="relative">
                        <RiGovernmentLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="state"
                          value={serviceSearch.state}
                          onChange={handleServiceChange}
                          placeholder="State"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100 text-sm"
                        />
                      </div>

                      {/* Pincode Filter */}
                      <div className="relative">
                        <MdPinDrop className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <input
                          type="text"
                          name="pincode"
                          value={serviceSearch.pincode}
                          onChange={handleServiceChange}
                          placeholder="Pincode"
                          maxLength="6"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100 text-sm"
                        />
                      </div>

                      {/* Sector Filter */}
                      <div className="relative">
                        <FaIndustry className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                        <select
                          name="sector"
                          value={serviceSearch.sector}
                          onChange={handleServiceChange}
                          className="w-full pl-10 pr-8 py-2.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-100 text-sm appearance-none bg-white"
                        >
                          <option value="">Select Sector</option>
                          {sectorOptions.map((sector, index) => (
                            <option key={index} value={sector}>{sector}</option>
                          ))}
                        </select>
                        <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs" />
                      </div>
                    </div>
                  </motion.div>
                </form>
              </motion.div>
            )}
          </motion.div>

          {/* Right side - Image */}
          <motion.div 
            className="relative h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl order-1 lg:order-2"
            variants={fadeInRight}
            initial="initial"
            animate="animate"
          >
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100">
              <img 
                src="/banner1.png" 
                alt="BizABC Platform" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Rest of the sections remain the same... */}
        {/* Section 2: What We Are Doing with Motivation Quote */}
        <motion.div 
          className="mb-16 sm:mb-20 text-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            className="max-w-4xl mx-auto px-4"
            variants={staggerContainer}
          >
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6"
              variants={fadeInUp}
            >
              Empowering Business{' '}
              <span className="text-blue-600 block sm:inline">Connections</span>
            </motion.h2>
            
            <motion.div 
              className="relative p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 mb-6 sm:mb-8"
              variants={scaleIn}
            >
              <FaQuoteRight className="absolute top-3 sm:top-4 right-3 sm:right-4 text-3xl sm:text-4xl text-blue-200" />
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 italic font-light">
                "Your success is our success. We're not just connecting buyers and sellers, 
                we're building lasting business relationships that drive growth and innovation."
              </p>
            </motion.div>

            <motion.p 
              className="text-sm sm:text-base md:text-lg text-gray-600"
              variants={fadeInUp}
            >
              Join India's fastest growing B2B marketplace where trust meets opportunity
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Section 3: Why Choose Us */}
        <motion.div 
          className="mb-16 sm:mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-4"
            variants={fadeInUp}
          >
            Why Choose <span className="text-purple-600">BizABC</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="p-5 sm:p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
                variants={scaleIn}
                whileHover={{ y: -5 }}
              >
                <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-${item.color}-100 flex items-center justify-center mb-3 sm:mb-4 mx-auto sm:mx-0`}>
                  {item.icon}
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2 text-center sm:text-left">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">{item.description}</p>
                <div className={`mt-3 mx-auto sm:mx-0 w-12 h-1 bg-${item.color}-500 rounded-full`}></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Section 4: Statistics */}
        <motion.div 
          className="mb-16 sm:mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-md sm:shadow-lg p-4 sm:p-6 border border-gray-100"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <div className={`absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full`}></div>
                <div className="relative">
                  <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br ${stat.color} bg-opacity-10 flex items-center justify-center mb-2 sm:mb-4`}>
                    <div className={`text-${stat.color.split('-')[1]}-600`}>
                      {stat.icon}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">{stat.value}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Section 5: Testimonials */}
        <motion.div 
          className="mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 px-4"
            variants={fadeInUp}
          >
            What Our <span className="text-amber-600">Clients Say</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="relative p-5 sm:p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100"
                variants={scaleIn}
                whileHover={{ y: -5 }}
              >
                {/* Quote Icon */}
                <FaQuoteRight className={`absolute top-3 sm:top-4 right-3 sm:right-4 text-2xl sm:text-3xl text-${testimonial.color}-200`} />
                
                {/* Rating */}
                <div className="flex mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-400 text-xs sm:text-sm" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 italic">"{testimonial.content}"</p>

                {/* User Info */}
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full mr-3 sm:mr-4 object-cover border-2 border-gray-200"
                  />
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500 hidden sm:block">{testimonial.company}</p>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${testimonial.color}-500 to-${testimonial.color}-600 rounded-b-xl`}></div>
              </motion.div>
            ))}
          </div>

          {/* Trust Badges */}
          <motion.div 
            className="mt-12 sm:mt-16 flex flex-wrap justify-center items-center gap-4 sm:gap-8 px-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: <FaCheckCircle className="text-blue-600 text-lg sm:text-xl" />, text: "ISO Certified" },
              { icon: <FaShieldAlt className="text-purple-600 text-lg sm:text-xl" />, text: "Secure Platform" },
              { icon: <FaTrophy className="text-amber-600 text-lg sm:text-xl" />, text: "Award Winning" },
              { icon: <FaRegSmile className="text-emerald-600 text-lg sm:text-xl" />, text: "10K+ Happy Clients" }
            ].map((badge, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-1 sm:gap-2"
                variants={fadeInUp}
              >
                {badge.icon}
                <span className="text-xs sm:text-sm text-gray-600">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default BizzABC;