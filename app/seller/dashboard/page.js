"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaStore,
  FaBoxOpen,
  FaUsers,
  FaStar,
  FaEye,
  FaThumbsUp,
  FaChartLine,
  FaShoppingCart,
  FaEnvelope,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaComments,
  FaTruck,
  FaWallet,
  FaPercentage,
  FaFileAlt,
  FaBullhorn,
  FaCog,
  FaSearch,
  FaFilter,
  FaDownload,
  FaCalendarAlt,
  FaWhatsapp,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaShareAlt,
  FaPhone
} from "react-icons/fa";
import {
  MdVerified,
  MdDashboard,
  MdTrendingUp,
  MdTrendingDown,
  MdOutlineMessage,
  MdPeople,
  MdReceipt,
  MdSettings,
  MdLogout,
  MdStar,
  MdStarHalf,
  MdStarOutline,
  MdWarning
} from "react-icons/md";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BizzABCNavbar from "@/navfooter/navbar";
import BizzABCFooter from "@/navfooter/footer";

const SellerDashboard = () => {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [accessDeniedMessage, setAccessDeniedMessage] = useState("");
  const [approvalStatus, setApprovalStatus] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showProductModal, setShowProductModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("week");

  // Dashboard Statistics
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalClients: 0,
    quotationsSent: 0,
    quotationsApproved: 0,
    quotationsPending: 0,
    quotationsRejected: 0,
    averageRating: 0,
    totalReviews: 0,
    responseRate: 0,
    responseTime: "0 hours"
  });

  // Chart Data
  const [salesData, setSalesData] = useState([
    { month: "Jan", sales: 45000, orders: 12, revenue: 45000 },
    { month: "Feb", sales: 52000, orders: 15, revenue: 52000 },
    { month: "Mar", sales: 48000, orders: 14, revenue: 48000 },
    { month: "Apr", sales: 61000, orders: 18, revenue: 61000 },
    { month: "May", sales: 58000, orders: 17, revenue: 58000 },
    { month: "Jun", sales: 72000, orders: 22, revenue: 72000 }
  ]);

  const [quotationData, setQuotationData] = useState([
    { month: "Jan", sent: 8, approved: 5, rejected: 2 },
    { month: "Feb", sent: 10, approved: 6, rejected: 3 },
    { month: "Mar", sent: 7, approved: 5, rejected: 1 },
    { month: "Apr", sent: 12, approved: 8, rejected: 2 },
    { month: "May", sent: 9, approved: 7, rejected: 1 },
    { month: "Jun", sent: 15, approved: 10, rejected: 3 }
  ]);

  const categoryData = [
    { name: "Electronics", value: 35, color: "#3B82F6" },
    { name: "Raw Materials", value: 25, color: "#10B981" },
    { name: "Packaging", value: 20, color: "#F59E0B" },
    { name: "Others", value: 20, color: "#8B5CF6" }
  ];

  // Products
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Industrial Steel Sheets",
      category: "Raw Materials",
      price: 25000,
      stock: 500,
      unit: "ton",
      status: "active",
      views: 1250,
      inquiries: 45,
      image: null
    },
    {
      id: 2,
      name: "Electronic Components Bundle",
      category: "Electronics",
      price: 1750,
      stock: 1000,
      unit: "piece",
      status: "active",
      views: 890,
      inquiries: 32,
      image: null
    },
    {
      id: 3,
      name: "Eco-friendly Packaging Roll",
      category: "Packaging",
      price: 850,
      stock: 2000,
      unit: "roll",
      status: "inactive",
      views: 450,
      inquiries: 18,
      image: null
    }
  ]);

  // Recent Quotations
  const [recentQuotations, setRecentQuotations] = useState([
    {
      id: 1,
      buyer: "RK Industries",
      product: "Steel Sheets",
      quantity: "100 tons",
      amount: "₹25,00,000",
      date: "2024-01-15",
      status: "approved",
      buyerRating: 4.5
    },
    {
      id: 2,
      buyer: "Tech Solutions Ltd",
      product: "Electronic Components",
      quantity: "500 pieces",
      amount: "₹8,75,000",
      date: "2024-01-14",
      status: "pending",
      buyerRating: 4.8
    },
    {
      id: 3,
      buyer: "EcoPack India",
      product: "Packaging Rolls",
      quantity: "1000 rolls",
      amount: "₹8,50,000",
      date: "2024-01-13",
      status: "negotiating",
      buyerRating: 4.2
    },
    {
      id: 4,
      buyer: "Mumbai Traders",
      product: "Raw Materials",
      quantity: "50 tons",
      amount: "₹12,50,000",
      date: "2024-01-12",
      status: "rejected",
      buyerRating: 3.8
    }
  ]);

  // Recent Clients
  const [recentClients, setRecentClients] = useState([
    {
      id: 1,
      name: "RK Industries",
      email: "contact@rkindustries.com",
      phone: "9876543210",
      totalOrders: 5,
      totalSpent: "₹1,25,00,000",
      lastOrder: "2024-01-10",
      status: "active"
    },
    {
      id: 2,
      name: "Tech Solutions Ltd",
      email: "info@techsolutions.com",
      phone: "9876543211",
      totalOrders: 3,
      totalSpent: "₹45,00,000",
      lastOrder: "2024-01-08",
      status: "active"
    },
    {
      id: 3,
      name: "EcoPack India",
      email: "sales@ecopack.com",
      phone: "9876543212",
      totalOrders: 2,
      totalSpent: "₹18,00,000",
      lastOrder: "2024-01-05",
      status: "inactive"
    }
  ]);

  // Reviews & Ratings
  const [reviews, setReviews] = useState([
    {
      id: 1,
      buyer: "RK Industries",
      rating: 5,
      comment: "Excellent product quality and timely delivery. Highly recommended!",
      date: "2024-01-10",
      response: "Thank you for your feedback!"
    },
    {
      id: 2,
      buyer: "Tech Solutions Ltd",
      rating: 4,
      comment: "Good quality products. Customer support is responsive.",
      date: "2024-01-08",
      response: "We appreciate your business!"
    },
    {
      id: 3,
      buyer: "Mumbai Traders",
      rating: 3,
      comment: "Products are good but delivery was delayed.",
      date: "2024-01-05",
      response: "Apologies for the delay. We're improving our logistics."
    }
  ]);

  // Announcements
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "New Product Line Launch",
      content: "We're excited to announce our new eco-friendly product line coming soon!",
      date: "2024-01-15",
      type: "product"
    },
    {
      id: 2,
      title: "Holiday Schedule",
      content: "Our office will be closed on Republic Day (Jan 26). Orders will be processed on Jan 27.",
      date: "2024-01-10",
      type: "general"
    }
  ]);

useEffect(() => {
  const checkAuthAndFetchData = async () => {
    try {
      setLoading(true);
      
      // Use the WORKING API endpoint
      const response = await fetch("/api/authbackend/seller/me", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      
      const data = await response.json();
      
      console.log("Dashboard Auth Check:", { 
        status: response.status, 
        hasUser: !!data.user,
        isApproved: data.user?.isApproved,
        approvalStatus: data.user?.approvalStatus
      });
      
      // Handle authentication errors
      if (response.status === 401) {
        setAuthError(true);
        setLoading(false);
        return;
      }
      
      if (!response.ok || !data.user) {
        setAuthError(true);
        setLoading(false);
        return;
      }
      
      // Check approval status - MUST have both conditions
      const isFullyApproved = data.user.isApproved === true && data.user.approvalStatus === 'approved';
      
      if (!isFullyApproved) {
        let message = "Your account does not have dashboard access.";
        if (data.user.approvalStatus === 'pending') {
          message = "Your account is pending admin approval. Please wait for verification.";
        } else if (data.user.approvalStatus === 'rejected') {
          message = "Your account has been rejected. Please contact support.";
        }
        
        setAccessDenied(true);
        setAccessDeniedMessage(message);
        setApprovalStatus(data.user.approvalStatus);
        setLoading(false);
        return;
      }
      
      // Success - user is authenticated AND approved
      setUserData(data.user);
      setApprovalStatus(data.user.approvalStatus);
      setLoading(false);
      
    } catch (error) {
      console.error("Error fetching seller data:", error);
      setAuthError(true);
      setLoading(false);
    }
  };
  
  checkAuthAndFetchData();
}, []);
  // Handle logout
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });
      router.push("/authfrontend/login/seller");
    } catch (error) {
      console.error("Logout error:", error);
      router.push("/authfrontend/login/seller");
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "approved": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "negotiating": return "bg-blue-100 text-blue-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "active": return "bg-green-100 text-green-800";
      case "inactive": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "approved": return <FaCheckCircle className="text-green-600" />;
      case "pending": return <FaClock className="text-yellow-600" />;
      case "negotiating": return <FaComments className="text-blue-600" />;
      case "rejected": return <FaTimesCircle className="text-red-600" />;
      default: return <FaClock className="text-gray-600" />;
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<MdStar key={i} className="text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<MdStarHalf key="half" className="text-yellow-400" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<MdStarOutline key={`empty-${i}`} className="text-gray-300" />);
    }
    return stars;
  };

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, color, prefix = "", suffix = "" }) => (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`text-2xl text-${color}-600`} />
        </div>
        {trend && (
          <div className={`flex items-center ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
            {trend === "up" ? <MdTrendingUp /> : <MdTrendingDown />}
            <span className="text-sm ml-1">{trendValue}%</span>
          </div>
        )}
      </div>
      <h3 className="text-3xl font-bold text-gray-800 mb-1">
        {prefix}{typeof value === "number" ? value.toLocaleString() : value}{suffix}
      </h3>
      <p className="text-gray-600 text-sm">{title}</p>
    </motion.div>
  );

  // Access Denied Screen
  if (accessDenied) {
    return (
      <>
        <BizzABCNavbar />
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              approvalStatus === 'pending' ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              {approvalStatus === 'pending' ? (
                <FaClock className="text-4xl text-yellow-600" />
              ) : (
                <MdWarning className="text-4xl text-red-600" />
              )}
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {approvalStatus === 'pending' ? 'Account Pending Approval' : 'Access Denied'}
            </h2>
            <p className="text-gray-600 mb-4">{accessDeniedMessage}</p>
            
            {approvalStatus === 'pending' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-yellow-800">
                  <strong>What happens next?</strong><br />
                  Our team will review your application within 24-48 hours. You'll receive an email notification once your account is approved.
                </p>
              </div>
            )}
            
            {approvalStatus === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-red-800">
                  <strong>Need help?</strong><br />
                  Please contact our support team at <strong>support@bizzabc.com</strong> for assistance with your application.
                </p>
              </div>
            )}
            
            <div className="space-y-3">
              <button
                onClick={() => router.push("/")}
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
              >
                Go to Homepage
              </button>
              <button
                onClick={handleLogout}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                Logout
              </button>
            </div>
          </motion.div>
        </div>
        <BizzABCFooter />
      </>
    );
  }

  if (authError) {
    return (
      <>
        <BizzABCNavbar />
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaStore className="text-4xl text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Authentication Required</h2>
            <p className="text-gray-600 mb-6">Please login as a seller to access your dashboard.</p>
            <button
              onClick={() => router.push("/authfrontend/login/seller")}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Login as Seller
            </button>
          </motion.div>
        </div>
        <BizzABCFooter />
      </>
    );
  }

 if (loading) {
  return (
    <>
      <BizzABCNavbar />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
      <BizzABCFooter />
    </>
  );
}

  // If not approved, don't show dashboard content
  if (!userData?.isApproved || userData?.approvalStatus !== 'approved') {
    return null; // This should not happen due to accessDenied check above
  }

  return (
    <>
      <BizzABCNavbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Welcome Banner - Only shown for approved sellers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-8 text-white"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Welcome back, {userData?.name}! 🚀
                  </h2>
                  <MdVerified className="text-yellow-400 text-2xl" />
                </div>
                <p className="text-purple-100">Manage your products, track orders, and grow your business.</p>
              </div>
              <div className="flex gap-3 mt-4 md:mt-0">
                <button
                  onClick={() => setShowProductModal(true)}
                  className="px-6 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <FaPlus />
                  List New Product
                </button>
                <button
                  onClick={() => setShowAnnouncementModal(true)}
                  className="px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-all flex items-center gap-2"
                >
                  <FaBullhorn />
                  Post Announcement
                </button>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Content - Only for approved sellers */}
          {activeTab === "overview" && (
            <>
              {/* Stats Grid - Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Total Products"
                  value={stats.totalProducts || products.length}
                  icon={FaBoxOpen}
                  trend="up"
                  trendValue="12"
                  color="blue"
                />
                <StatCard
                  title="Total Orders"
                  value={stats.totalOrders || 0}
                  icon={FaShoppingCart}
                  trend="up"
                  trendValue="8"
                  color="green"
                />
                <StatCard
                  title="Total Revenue"
                  value={stats.totalRevenue || 0}
                  icon={FaWallet}
                  trend="up"
                  trendValue="15"
                  color="purple"
                  prefix="₹"
                />
                <StatCard
                  title="Total Clients"
                  value={stats.totalClients || recentClients.length}
                  icon={FaUsers}
                  trend="up"
                  trendValue="10"
                  color="orange"
                />
              </div>

              {/* Stats Grid - Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Quotations Sent"
                  value={stats.quotationsSent || 0}
                  icon={FaFileAlt}
                  trend="up"
                  trendValue="5"
                  color="indigo"
                />
                <StatCard
                  title="Quotations Approved"
                  value={stats.quotationsApproved || 0}
                  icon={FaCheckCircle}
                  trend="up"
                  trendValue="8"
                  color="green"
                />
                <StatCard
                  title="Pending Quotations"
                  value={stats.quotationsPending || 0}
                  icon={FaClock}
                  trend="down"
                  trendValue="3"
                  color="yellow"
                />
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <FaStar className="text-2xl text-teal-600" />
                    </div>
                    <span className="text-xs text-gray-500">Rating</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-3xl font-bold text-gray-800">{stats.averageRating || 4.2}</h3>
                    <div className="flex">{renderStars(stats.averageRating || 4.2)}</div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{stats.totalReviews || 0} Total Reviews</p>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Sales Trend Chart */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-800">Sales Trend</h3>
                    <select className="px-3 py-1 border rounded-lg text-sm">
                      <option>Last 6 Months</option>
                      <option>Last 3 Months</option>
                      <option>Last Month</option>
                    </select>
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} name="Revenue (₹)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Quotation Analysis Chart */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Quotation Analysis</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={quotationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="sent" fill="#3B82F6" name="Sent" />
                      <Bar dataKey="approved" fill="#10B981" name="Approved" />
                      <Bar dataKey="rejected" fill="#EF4444" name="Rejected" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* Products Section */}
          {activeTab === "products" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
            >
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">My Products</h3>
                <button
                  onClick={() => setShowProductModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <FaPlus /> Add Product
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Views</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500">SKU: #{product.id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">₹{product.price.toLocaleString()}/{product.unit}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{product.stock} {product.unit}s</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{product.views}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(product.status)}`}>
                            {product.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="p-1 text-blue-600 hover:text-blue-800">
                              <FaEdit />
                            </button>
                            <button className="p-1 text-red-600 hover:text-red-800">
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Quotations Section */}
          {activeTab === "quotations" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
            >
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-800">Recent Quotations</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Buyer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentQuotations.map((quote) => (
                      <tr key={quote.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{quote.buyer}</div>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            {renderStars(quote.buyerRating)}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{quote.product}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{quote.quantity}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{quote.amount}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{quote.date}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ${getStatusColor(quote.status)}`}>
                            {getStatusIcon(quote.status)}
                            {quote.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="p-1 text-green-600 hover:text-green-800">
                              <FaCheckCircle />
                            </button>
                            <button className="p-1 text-red-600 hover:text-red-800">
                              <FaTimesCircle />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Rest of the sections (Clients, Reviews, Announcements remain the same) */}
          {/* Clients Section */}
          {activeTab === "clients" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
            >
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-800">Connected Clients</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {recentClients.map((client) => (
                  <div key={client.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{client.name}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                            <span className="flex items-center gap-1"><FaEnvelope /> {client.email}</span>
                            <span className="flex items-center gap-1"><FaPhone /> {client.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-6">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-800">{client.totalOrders}</p>
                          <p className="text-xs text-gray-500">Total Orders</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-800">{client.totalSpent}</p>
                          <p className="text-xs text-gray-500">Total Spent</p>
                        </div>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors flex items-center gap-2">
                          <FaWhatsapp /> Message
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Reviews Section */}
          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
            >
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-800">Customer Reviews & Ratings</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {reviews.map((review) => (
                  <div key={review.id} className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900">{review.buyer}</span>
                          <div className="flex">{renderStars(review.rating)}</div>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                        {review.response && (
                          <div className="mt-3 pl-4 border-l-4 border-purple-500 bg-purple-50 p-3 rounded-lg">
                            <p className="text-sm text-purple-800"><strong>Your Response:</strong> {review.response}</p>
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{review.date}</p>
                        {!review.response && (
                          <button className="mt-2 text-sm text-purple-600 hover:text-purple-700">Reply to Review</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Announcements Section */}
          {activeTab === "announcements" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
            >
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Announcements</h3>
                <button
                  onClick={() => setShowAnnouncementModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <FaPlus /> Post Announcement
                </button>
              </div>
              <div className="divide-y divide-gray-200">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{announcement.title}</h4>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            announcement.type === "product" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                          }`}>
                            {announcement.type === "product" ? "Product Update" : "General"}
                          </span>
                        </div>
                        <p className="text-gray-600">{announcement.content}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{announcement.date}</p>
                        <div className="flex gap-2 mt-2">
                          <button className="text-blue-600 hover:text-blue-700">
                            <FaEdit />
                          </button>
                          <button className="text-red-600 hover:text-red-700">
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Add Product Modal */}
        <AnimatePresence>
          {showProductModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowProductModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4">List New Product</h2>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                      <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-purple-500 focus:border-purple-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                        <select className="w-full px-4 py-2 border rounded-lg">
                          <option>Electronics</option>
                          <option>Raw Materials</option>
                          <option>Packaging</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unit *</label>
                        <select className="w-full px-4 py-2 border rounded-lg">
                          <option>piece</option>
                          <option>kg</option>
                          <option>ton</option>
                          <option>roll</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                        <input type="number" className="w-full px-4 py-2 border rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity *</label>
                        <input type="number" className="w-full px-4 py-2 border rounded-lg" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                      <textarea rows="3" className="w-full px-4 py-2 border rounded-lg"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
                      <input type="file" multiple className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button type="submit" className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">
                        List Product
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowProductModal(false)}
                        className="flex-1 py-2 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Post Announcement Modal */}
        <AnimatePresence>
          {showAnnouncementModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowAnnouncementModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl max-w-lg w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Post Announcement</h2>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                      <input type="text" className="w-full px-4 py-2 border rounded-lg" placeholder="Enter announcement title" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                      <select className="w-full px-4 py-2 border rounded-lg">
                        <option>General</option>
                        <option>Product Update</option>
                        <option>Promotional</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
                      <textarea rows="4" className="w-full px-4 py-2 border rounded-lg" placeholder="Write your announcement here..."></textarea>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button type="submit" className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">
                        Post Announcement
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAnnouncementModal(false)}
                        className="flex-1 py-2 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <BizzABCFooter />
    </>
  );
};

export default SellerDashboard;