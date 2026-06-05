"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPaperPlane, 
  FaInbox, 
  FaHandshake, 
  FaCheckCircle, 
  FaSearch, 
  FaPlus, 
  FaFileAlt, 
  FaChartLine, 
  FaBell, 
  FaStar, 
  FaClock,
  FaEye,
  FaReply,
  FaDownload,
  FaFilter,
  FaCalendarAlt,
  FaBuilding,
  FaTruck,
  FaRupeeSign,
  FaShoppingCart,
  FaClipboardList,
  FaUserFriends,
  FaEnvelope,
  FaPhoneAlt,
  FaThLarge,
  FaListUl,
  FaTimes,
  FaCheck,
  FaChevronRight,
  FaChevronLeft,
  FaEllipsisH,
  FaWhatsapp,
  FaLinkedin,
  FaSpinner,
  FaExclamationTriangle,
  FaSignInAlt
} from 'react-icons/fa';
import { 
  MdVerified, 
  MdTrendingUp, 
  MdTrendingDown,
  MdOutlineMessage,
  MdDashboard,
  MdReceipt,
  MdPeople,
  MdSettings,
  MdLogout
} from 'react-icons/md';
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
} from 'recharts';
import { useRouter } from 'next/navigation';
import BizzABCNavbar from '@/navfooter/navbar';
import BizzABCFooter from '@/navfooter/footer';

const BuyerDashboard = () => {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');
  const [dashboardData, setDashboardData] = useState(null);

  // Dashboard Statistics
  const [stats, setStats] = useState({
    quotationsSent: 0,
    quotationsReceived: 0,
    suppliersConnected: 0,
    quotationsRequested: 0,
    quotationsApproved: 0,
    pendingQuotations: 0,
    totalOrders: 0,
    totalSpent: 0,
    averageResponseTime: '0 hours',
    satisfactionRate: 0
  });

  // Chart Data
  const quotationTrendData = [
    { month: 'Jan', sent: 12, received: 8, approved: 5 },
    { month: 'Feb', sent: 15, received: 10, approved: 7 },
    { month: 'Mar', sent: 18, received: 12, approved: 8 },
    { month: 'Apr', sent: 22, received: 15, approved: 10 },
    { month: 'May', sent: 20, received: 14, approved: 9 },
    { month: 'Jun', sent: 24, received: 18, approved: 12 },
  ];

  const categorySpendData = [
    { name: 'Electronics', value: 45, color: '#3B82F6' },
    { name: 'Raw Materials', value: 30, color: '#10B981' },
    { name: 'Packaging', value: 15, color: '#F59E0B' },
    { name: 'Logistics', value: 10, color: '#8B5CF6' },
  ];

  // Recent Quotations
  const [recentQuotations, setRecentQuotations] = useState([]);

  // Top Suppliers
  const [topSuppliers, setTopSuppliers] = useState([]);

  // Recent Activity
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Check authentication and fetch dashboard data
    const checkAuthAndFetchData = async () => {
      try {
        setLoading(true);
        setAuthError(false);
        
        // First, check if buyer is authenticated
        const authResponse = await fetch('/api/authbackend/buyer/me', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include'
        });
        
        const authData = await authResponse.json();
        
        if (!authResponse.ok || !authData.success) {
          console.error('Authentication failed:', authData);
          setAuthError(true);
          setLoading(false);
          return;
        }
        
        // Set user data
        setUserData(authData.user);
        
        // Fetch dashboard statistics
        const statsResponse = await fetch('/api/dashboard/buyer/stats', {
          credentials: 'include'
        });
        
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats(statsData);
        }
        
        // Fetch recent quotations
        const quotationsResponse = await fetch('/api/dashboard/buyer/quotations?limit=5', {
          credentials: 'include'
        });
        
        if (quotationsResponse.ok) {
          const quotationsData = await quotationsResponse.json();
          setRecentQuotations(quotationsData);
        } else {
          // Set sample data for demo
          setRecentQuotations([
            {
              id: 1,
              product: "Industrial Grade Steel Sheets",
              quantity: "500 units",
              supplier: "SteelCorp Industries",
              supplierRating: 4.5,
              date: "2024-01-15",
              status: "approved",
              amount: "₹2,50,000",
              responseTime: "2 hours"
            },
            {
              id: 2,
              product: "Electronic Components Bundle",
              quantity: "1000 pcs",
              supplier: "TechComponents Ltd",
              supplierRating: 4.8,
              date: "2024-01-14",
              status: "pending",
              amount: "₹1,75,000",
              responseTime: "5 hours"
            },
            {
              id: 3,
              product: "Packaging Material Roll",
              quantity: "200 rolls",
              supplier: "EcoPack Solutions",
              supplierRating: 4.2,
              date: "2024-01-13",
              status: "received",
              amount: "₹85,000",
              responseTime: "1 hour"
            }
          ]);
        }
        
        // Fetch top suppliers
        const suppliersResponse = await fetch('/api/dashboard/buyer/suppliers?limit=3', {
          credentials: 'include'
        });
        
        if (suppliersResponse.ok) {
          const suppliersData = await suppliersResponse.json();
          setTopSuppliers(suppliersData);
        } else {
          setTopSuppliers([
            {
              id: 1,
              name: "SteelCorp Industries",
              category: "Raw Materials",
              rating: 4.8,
              totalOrders: 12,
              responseRate: 98,
              avatar: "SC"
            },
            {
              id: 2,
              name: "TechComponents Ltd",
              category: "Electronics",
              rating: 4.7,
              totalOrders: 8,
              responseRate: 95,
              avatar: "TC"
            }
          ]);
        }
        
        // Fetch recent activity
        const activityResponse = await fetch('/api/dashboard/buyer/activity?limit=5', {
          credentials: 'include'
        });
        
        if (activityResponse.ok) {
          const activityData = await activityResponse.json();
          setRecentActivity(activityData);
        } else {
          setRecentActivity([
            { id: 1, action: "New quotation received", product: "Steel Sheets", from: "SteelCorp", time: "5 minutes ago", icon: FaInbox },
            { id: 2, action: "Quotation approved", product: "Electronic Components", from: "TechComponents", time: "1 hour ago", icon: FaCheckCircle }
          ]);
        }
        
        setLoading(false);
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setAuthError(true);
        setLoading(false);
      }
    };
    
    checkAuthAndFetchData();
  }, []);

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'received': return 'bg-blue-100 text-blue-800';
      case 'negotiating': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'approved': return <FaCheckCircle className="text-green-600" />;
      case 'pending': return <FaClock className="text-yellow-600" />;
      case 'received': return <FaInbox className="text-blue-600" />;
      case 'negotiating': return <FaHandshake className="text-purple-600" />;
      default: return <FaFileAlt className="text-gray-600" />;
    }
  };

  const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`text-2xl text-${color}-600`} />
        </div>
        {trend && (
          <div className={`flex items-center ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <MdTrendingUp /> : <MdTrendingDown />}
            <span className="text-sm ml-1">{trendValue}%</span>
          </div>
        )}
      </div>
      <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
      <p className="text-gray-600 text-sm">{title}</p>
    </motion.div>
  );

  // If not authenticated, show login prompt
  if (authError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaExclamationTriangle className="text-4xl text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Authentication Required</h2>
          <p className="text-gray-600 mb-6">
            Please login as a buyer to access your dashboard.
          </p>
          <button
            onClick={() => router.push('/authfrontend/login')}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <FaSignInAlt />
            Login to Your Account
          </button>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4">
            <FaSpinner className="text-4xl text-blue-600 animate-spin" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <BizzABCNavbar/>
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Top Navigation Bar */}
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Welcome back, {userData?.name || 'Buyer'}! 👋
              </h2>
              <p className="text-blue-100">Track your quotations, connect with suppliers, and grow your business.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
              <button
                onClick={() => setShowProductSearch(true)}
                className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2 justify-center"
              >
                <FaSearch />
                Search Products
              </button>
              <button
                onClick={() => setShowQuoteModal(true)}
                className="px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-all flex items-center gap-2 justify-center"
              >
                <FaPlus />
                Create Quotation
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid - First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Quotations Sent" 
            value={stats.quotationsSent || 24} 
            icon={FaPaperPlane}
            trend="up"
            trendValue="12"
            color="blue"
          />
          <StatCard 
            title="Quotations Received" 
            value={stats.quotationsReceived || 18} 
            icon={FaInbox}
            trend="up"
            trendValue="8"
            color="green"
          />
          <StatCard 
            title="Suppliers Connected" 
            value={stats.suppliersConnected || 45} 
            icon={FaHandshake}
            trend="up"
            trendValue="15"
            color="purple"
          />
          <StatCard 
            title="Quotations Approved" 
            value={stats.quotationsApproved || 12} 
            icon={FaCheckCircle}
            trend="up"
            trendValue="20"
            color="yellow"
          />
        </div>

        {/* Stats Grid - Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <FaClock className="text-2xl text-orange-600" />
              </div>
              <span className="text-xs text-gray-500">Avg. Response</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{stats.averageResponseTime || '2.5 hours'}</h3>
            <p className="text-sm text-gray-600 mt-1">Average Response Time</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <FaClock className="text-2xl text-red-600" />
              </div>
              <span className="text-xs text-gray-500">Pending</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{stats.pendingQuotations || 8}</h3>
            <p className="text-sm text-gray-600 mt-1">Pending Quotations</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <FaShoppingCart className="text-2xl text-indigo-600" />
              </div>
              <span className="text-xs text-gray-500">Total Orders</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{stats.totalOrders || 28}</h3>
            <p className="text-sm text-gray-600 mt-1">Completed Orders</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-teal-100 rounded-lg">
                <FaRupeeSign className="text-2xl text-teal-600" />
              </div>
              <span className="text-xs text-gray-500">Total Spent</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">₹{(stats.totalSpent || 425000).toLocaleString()}</h3>
            <p className="text-sm text-gray-600 mt-1">Lifetime Value</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Quotation Trend Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Quotation Trends</h3>
              <select className="px-3 py-1 border rounded-lg text-sm">
                <option>Last 6 Months</option>
                <option>Last 3 Months</option>
                <option>Last Month</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={quotationTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="sent" stroke="#3B82F6" name="Sent" />
                <Line type="monotone" dataKey="received" stroke="#10B981" name="Received" />
                <Line type="monotone" dataKey="approved" stroke="#F59E0B" name="Approved" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Spend Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categorySpendData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categorySpendData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Quotations Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">Recent Quotations</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All →
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentQuotations.map((quote) => (
                  <tr key={quote.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{quote.product}</div>
                      <div className="text-sm text-gray-500">{quote.quantity}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex items-center">
                          <span className="text-sm text-gray-900">{quote.supplier}</span>
                          {quote.supplierRating && (
                            <div className="flex items-center ml-2">
                              <FaStar className="text-yellow-400 text-xs" />
                              <span className="text-xs text-gray-600 ml-1">{quote.supplierRating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{quote.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{quote.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-1 text-blue-600 hover:text-blue-800">
                          <FaEye />
                        </button>
                        <button className="p-1 text-green-600 hover:text-green-800">
                          <FaReply />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Suppliers and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Suppliers */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Top Suppliers</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {topSuppliers.map((supplier) => (
                <div key={supplier.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                      {supplier.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{supplier.name}</p>
                      <p className="text-sm text-gray-500">{supplier.category}</p>
                      <div className="flex items-center mt-1">
                        <FaStar className="text-yellow-400 text-sm" />
                        <span className="text-sm text-gray-600 ml-1">{supplier.rating}</span>
                        <span className="text-xs text-gray-400 ml-2">• {supplier.totalOrders} orders</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">
                        {activity.product && `${activity.product} • `}
                        {activity.from && `from ${activity.from}`}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Create Quotation Modal - To be implemented */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Create New Quotation</h2>
              {/* Add quotation form here */}
              <button onClick={() => setShowQuoteModal(false)} className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-lg">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    <BizzABCFooter/>
    </>
  );
};

export default BuyerDashboard;