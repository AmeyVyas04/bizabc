"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUsers,
  FaSearch,
  FaArrowLeft,
  FaArrowRight,
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaBuilding,
  FaStar,
  FaStarHalf,
  FaEye,
  FaShoppingCart,
  FaWallet,
  FaCalendarAlt,
  FaComments,
  FaFilter,
  FaDownload,
  FaChartLine,
  FaUserCheck,
  FaUserPlus,
  FaRegClock,
  FaCheckCircle,
  FaTruck,
  FaFileInvoice
} from "react-icons/fa";
import {
  MdClose,
  MdVerified,
  MdPending,
  MdDone,
  MdLocationOn,
  MdBusiness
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
  Cell
} from "recharts";
import { GrStarOutline } from "react-icons/gr";

const SellerClients = () => {
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [clientTypeFilter, setClientTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("totalSpent");
  const [currentPage, setCurrentPage] = useState(1);
  const [clientsPerPage] = useState(8);
  const [showClientModal, setShowClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [sendingMessage, setSendingMessage] = useState(null);

  useEffect(() => {
    // Simulate fetching clients from API
    const fetchClients = async () => {
      setLoading(true);
      setTimeout(() => {
        setClients(dummyClients);
        setLoading(false);
      }, 1000);
    };
    
    fetchClients();
  }, []);

  // Dummy clients data
  const dummyClients = [
    {
      id: "1",
      name: "RK Industries",
      email: "contact@rkindustries.com",
      phone: "+91 98765 43210",
      alternatePhone: "+91 98765 43211",
      companyName: "RK Industries Pvt Ltd",
      gst: "27AAACA1234A1Z",
      address: "123, Industrial Area, Andheri East, Mumbai - 400093",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400093",
      country: "India",
      type: "repeat",
      totalOrders: 5,
      totalSpent: 12500000,
      avgOrderValue: 2500000,
      lastOrderDate: "2024-01-15",
      firstOrderDate: "2023-08-10",
      productsPurchased: [
        { name: "Industrial Steel Sheets", quantity: 250, total: 6250000 },
        { name: "Precision Tools", quantity: 15, total: 187500 }
      ],
      inquiries: 8,
      quotations: 6,
      approvedQuotations: 5,
      rating: 4.5,
      totalReviews: 12,
      preferredPayment: "Bank Transfer",
      deliveryPreference: "Express",
      status: "active",
      lastInteraction: "2024-01-18",
      notes: "Key client, prefers bulk orders",
      paymentTerms: "Net 30 days",
      creditLimit: 5000000
    },
    {
      id: "2",
      name: "Tech Solutions Ltd",
      email: "info@techsolutions.com",
      phone: "+91 98765 43211",
      alternatePhone: null,
      companyName: "Tech Solutions Ltd",
      gst: "27BBBCD1234B1Z",
      address: "45, Tech Park, Whitefield, Bangalore - 560066",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560066",
      country: "India",
      type: "repeat",
      totalOrders: 3,
      totalSpent: 4850000,
      avgOrderValue: 1616666,
      lastOrderDate: "2024-01-10",
      firstOrderDate: "2023-10-05",
      productsPurchased: [
        { name: "Electronic Components Bundle", quantity: 1000, total: 1750000 },
        { name: "LED Display Panels", quantity: 50, total: 275000 }
      ],
      inquiries: 12,
      quotations: 4,
      approvedQuotations: 3,
      rating: 4.8,
      totalReviews: 8,
      preferredPayment: "Credit Card",
      deliveryPreference: "Standard",
      status: "active",
      lastInteraction: "2024-01-16",
      notes: "Growing client, potential for large orders",
      paymentTerms: "Net 15 days",
      creditLimit: 3000000
    },
    {
      id: "3",
      name: "EcoPack India",
      email: "sales@ecopack.com",
      phone: "+91 98765 43212",
      alternatePhone: "+91 98765 43213",
      companyName: "EcoPack India",
      gst: "27CCCDE1234C1Z",
      address: "78, Green Industrial Estate, Pune - 411001",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India",
      type: "new",
      totalOrders: 2,
      totalSpent: 1850000,
      avgOrderValue: 925000,
      lastOrderDate: "2024-01-08",
      firstOrderDate: "2023-12-01",
      productsPurchased: [
        { name: "Eco-friendly Packaging Roll", quantity: 1000, total: 850000 },
        { name: "Packaging Straps", quantity: 500, total: 225000 }
      ],
      inquiries: 6,
      quotations: 3,
      approvedQuotations: 2,
      rating: 4.2,
      totalReviews: 4,
      preferredPayment: "UPI",
      deliveryPreference: "Standard",
      status: "active",
      lastInteraction: "2024-01-12",
      notes: "Interested in sustainable products",
      paymentTerms: "Net 45 days",
      creditLimit: 1500000
    },
    {
      id: "4",
      name: "Mumbai Traders",
      email: "contact@mumbaitraders.com",
      phone: "+91 98765 43213",
      alternatePhone: null,
      companyName: "Mumbai Traders",
      gst: "27DDDEF1234D1Z",
      address: "56, Trading Complex, Crawford Market, Mumbai - 400001",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India",
      type: "one-time",
      totalOrders: 1,
      totalSpent: 1405000,
      avgOrderValue: 1405000,
      lastOrderDate: "2024-01-05",
      firstOrderDate: "2024-01-05",
      productsPurchased: [
        { name: "Industrial Steel Sheets", quantity: 50, total: 1250000 }
      ],
      inquiries: 3,
      quotations: 2,
      approvedQuotations: 1,
      rating: 3.8,
      totalReviews: 2,
      preferredPayment: "Cash",
      deliveryPreference: "Express",
      status: "inactive",
      lastInteraction: "2024-01-10",
      notes: "One-time bulk purchase",
      paymentTerms: "Advance",
      creditLimit: 0
    },
    {
      id: "5",
      name: "Delhi Metals",
      email: "info@delhimetals.com",
      phone: "+91 98765 43214",
      alternatePhone: "+91 98765 43215",
      companyName: "Delhi Metals Pvt Ltd",
      gst: "27EEEFG1234E1Z",
      address: "12, Metal Market, Kirti Nagar, Delhi - 110015",
      city: "Delhi",
      state: "Delhi",
      pincode: "110015",
      country: "India",
      type: "repeat",
      totalOrders: 8,
      totalSpent: 28500000,
      avgOrderValue: 3562500,
      lastOrderDate: "2024-01-18",
      firstOrderDate: "2023-06-15",
      productsPurchased: [
        { name: "Industrial Steel Sheets", quantity: 800, total: 20000000 },
        { name: "Hydraulic Cylinder", quantity: 30, total: 555000 }
      ],
      inquiries: 15,
      quotations: 10,
      approvedQuotations: 8,
      rating: 4.7,
      totalReviews: 20,
      preferredPayment: "Letter of Credit",
      deliveryPreference: "Freight",
      status: "active",
      lastInteraction: "2024-01-20",
      notes: "Premium client, very reliable",
      paymentTerms: "Net 60 days",
      creditLimit: 10000000
    },
    {
      id: "6",
      name: "Bangalore Electronics",
      email: "sales@blrelectronics.com",
      phone: "+91 98765 43215",
      alternatePhone: null,
      companyName: "Bangalore Electronics",
      gst: "27FFFGH1234F1Z",
      address: "89, Electronic City, Bangalore - 560100",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560100",
      country: "India",
      type: "repeat",
      totalOrders: 4,
      totalSpent: 7150000,
      avgOrderValue: 1787500,
      lastOrderDate: "2024-01-20",
      firstOrderDate: "2023-09-20",
      productsPurchased: [
        { name: "Electronic Components Bundle", quantity: 1500, total: 2625000 },
        { name: "LED Display Panels", quantity: 80, total: 440000 }
      ],
      inquiries: 9,
      quotations: 5,
      approvedQuotations: 4,
      rating: 4.9,
      totalReviews: 15,
      preferredPayment: "Net Banking",
      deliveryPreference: "Express",
      status: "active",
      lastInteraction: "2024-01-22",
      notes: "Fast-growing electronics client",
      paymentTerms: "Net 15 days",
      creditLimit: 4000000
    },
    {
      id: "7",
      name: "Chennai Auto Parts",
      email: "info@chennaiauto.com",
      phone: "+91 98765 43216",
      alternatePhone: "+91 98765 43217",
      companyName: "Chennai Auto Parts",
      gst: "27GGGHIJ1234G1Z",
      address: "34, Industrial Estate, Ambattur, Chennai - 600058",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600058",
      country: "India",
      type: "new",
      totalOrders: 1,
      totalSpent: 425000,
      avgOrderValue: 425000,
      lastOrderDate: "2024-01-14",
      firstOrderDate: "2024-01-14",
      productsPurchased: [
        { name: "Hydraulic Cylinder", quantity: 5, total: 92500 }
      ],
      inquiries: 4,
      quotations: 3,
      approvedQuotations: 1,
      rating: 4.0,
      totalReviews: 1,
      preferredPayment: "Bank Transfer",
      deliveryPreference: "Standard",
      status: "active",
      lastInteraction: "2024-01-18",
      notes: "New client, promising potential",
      paymentTerms: "Net 30 days",
      creditLimit: 500000
    },
    {
      id: "8",
      name: "Ahmedabad Textiles",
      email: "contact@ahmedabadtextiles.com",
      phone: "+91 98765 43218",
      alternatePhone: null,
      companyName: "Ahmedabad Textiles",
      gst: "27HHHIJK1234H1Z",
      address: "67, Textile Market, Nikol, Ahmedabad - 382350",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "382350",
      country: "India",
      type: "repeat",
      totalOrders: 6,
      totalSpent: 9250000,
      avgOrderValue: 1541666,
      lastOrderDate: "2024-01-12",
      firstOrderDate: "2023-07-25",
      productsPurchased: [
        { name: "Industrial Steel Sheets", quantity: 150, total: 3750000 },
        { name: "Safety Equipment Kit", quantity: 100, total: 280000 }
      ],
      inquiries: 11,
      quotations: 8,
      approvedQuotations: 6,
      rating: 4.6,
      totalReviews: 9,
      preferredPayment: "Cheque",
      deliveryPreference: "Standard",
      status: "active",
      lastInteraction: "2024-01-15",
      notes: "Consistent monthly orders",
      paymentTerms: "Net 30 days",
      creditLimit: 3500000
    },
    {
      id: "9",
      name: "Hyderabad Pharma",
      email: "info@hyderabadpharma.com",
      phone: "+91 98765 43219",
      alternatePhone: "+91 98765 43220",
      companyName: "Hyderabad Pharma",
      gst: "27IIJKLM1234I1Z",
      address: "123, Pharma City, Hyderabad - 500019",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500019",
      country: "India",
      type: "one-time",
      totalOrders: 1,
      totalSpent: 350000,
      avgOrderValue: 350000,
      lastOrderDate: "2023-12-28",
      firstOrderDate: "2023-12-28",
      productsPurchased: [
        { name: "Precision Measurement Tools", quantity: 10, total: 125000 }
      ],
      inquiries: 2,
      quotations: 1,
      approvedQuotations: 1,
      rating: 4.3,
      totalReviews: 2,
      preferredPayment: "Bank Transfer",
      deliveryPreference: "Express",
      status: "inactive",
      lastInteraction: "2024-01-05",
      notes: "Trial order, awaiting repeat",
      paymentTerms: "Advance",
      creditLimit: 0
    }
  ];

  // Chart data for client analytics
  const topClientsData = clients
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5)
    .map(client => ({
      name: client.name.split(' ')[0],
      spent: client.totalSpent / 100000,
      orders: client.totalOrders
    }));

  const clientTypeData = [
    { name: "Repeat", value: clients.filter(c => c.type === "repeat").length, color: "#8B5CF6" },
    { name: "New", value: clients.filter(c => c.type === "new").length, color: "#10B981" },
    { name: "One-time", value: clients.filter(c => c.type === "one-time").length, color: "#F59E0B" }
  ];

  const monthlyOrdersData = [
    { month: "Aug", orders: 12, revenue: 85 },
    { month: "Sep", orders: 15, revenue: 110 },
    { month: "Oct", orders: 18, revenue: 135 },
    { month: "Nov", orders: 22, revenue: 175 },
    { month: "Dec", orders: 28, revenue: 225 },
    { month: "Jan", orders: 32, revenue: 280 }
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400 text-sm" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalf key="half" className="text-yellow-400 text-sm" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<GrStarOutline key={`empty-${i}`} className="text-gray-300 text-sm" />);
    }
    return stars;
  };

  const getClientTypeColor = (type) => {
    switch(type) {
      case "repeat": return "bg-green-100 text-green-800";
      case "new": return "bg-blue-100 text-blue-800";
      case "one-time": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getClientTypeIcon = (type) => {
    switch(type) {
      case "repeat": return <FaUserCheck className="text-green-600" />;
      case "new": return <FaUserPlus className="text-blue-600" />;
      case "one-time": return <FaRegClock className="text-gray-600" />;
      default: return <FaUsers className="text-gray-600" />;
    }
  };

  const getClientTypeText = (type) => {
    switch(type) {
      case "repeat": return "Repeat Client";
      case "new": return "New Client";
      case "one-time": return "One-time Client";
      default: return type;
    }
  };

  const handleSendMessage = async (clientId, method) => {
    setSendingMessage(clientId);
    setTimeout(() => {
      alert(`${method} message feature coming soon!`);
      setSendingMessage(null);
    }, 1500);
  };

  // Filter clients
  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.phone.includes(searchTerm);
    const matchesType = clientTypeFilter === "all" || client.type === clientTypeFilter;
    return matchesSearch && matchesType;
  });

  // Sort clients
  const sortedClients = [...filteredClients].sort((a, b) => {
    if (sortBy === "totalSpent") return b.totalSpent - a.totalSpent;
    if (sortBy === "totalOrders") return b.totalOrders - a.totalOrders;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  // Pagination
  const indexOfLastClient = currentPage * clientsPerPage;
  const indexOfFirstClient = indexOfLastClient - clientsPerPage;
  const currentClients = sortedClients.slice(indexOfFirstClient, indexOfLastClient);
  const totalPages = Math.ceil(sortedClients.length / clientsPerPage);

  const ClientCard = ({ client }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-bold text-white text-lg truncate">{client.name}</h3>
              <p className="text-purple-100 text-xs truncate">{client.companyName}</p>
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getClientTypeColor(client.type)}`}>
              {getClientTypeIcon(client.type)}
              <span>{getClientTypeText(client.type)}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          {/* Contact Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaEnvelope className="text-purple-500 text-xs" />
              <span className="truncate">{client.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaPhone className="text-purple-500 text-xs" />
              <span>{client.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MdLocationOn className="text-purple-500 text-xs" />
              <span className="truncate">{client.city}, {client.state}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
            <div className="text-center">
              <p className="text-xs text-gray-500">Total Orders</p>
              <p className="text-lg font-bold text-gray-900">{client.totalOrders}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">Total Spent</p>
              <p className="text-lg font-bold text-purple-600">₹{(client.totalSpent / 100000).toFixed(1)}L</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">Rating</p>
              <div className="flex justify-center">{renderStars(client.rating)}</div>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">Last Order</p>
              <p className="text-sm font-medium text-gray-700">{client.lastOrderDate}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setSelectedClient(client);
                setShowClientModal(true);
              }}
              className="flex-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
            >
              <FaEye /> View
            </button>
            <button
              onClick={() => handleSendMessage(client.id, "WhatsApp")}
              disabled={sendingMessage === client.id}
              className="flex-1 px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {sendingMessage === client.id ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
              ) : (
                <FaWhatsapp />
              )}
              WhatsApp
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading clients...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Clients</h1>
            <p className="text-gray-600 text-sm sm:text-base mt-1">Manage and track your client relationships</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaUsers className="text-blue-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">{clients.length}</span>
            </div>
            <p className="text-gray-600 text-sm">Total Clients</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaUserCheck className="text-green-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {clients.filter(c => c.type === "repeat").length}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Repeat Clients</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaUserPlus className="text-blue-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {clients.filter(c => c.type === "new").length}
              </span>
            </div>
            <p className="text-gray-600 text-sm">New Clients</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaWallet className="text-purple-500 text-xl" />
              <span className="text-lg font-bold text-gray-900">
                ₹{(clients.reduce((sum, c) => sum + c.totalSpent, 0) / 100000).toFixed(1)}L
              </span>
            </div>
            <p className="text-gray-600 text-sm">Total Revenue</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaShoppingCart className="text-orange-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {clients.reduce((sum, c) => sum + c.totalOrders, 0)}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Total Orders</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Clients Chart */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Clients by Revenue</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topClientsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="spent" fill="#8B5CF6" name="Revenue (Lakhs ₹)" />
                <Bar dataKey="orders" fill="#3B82F6" name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Client Distribution Chart */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={clientTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {clientTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search clients by name, email, company or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={clientTypeFilter}
                onChange={(e) => setClientTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="all">All Client Types</option>
                <option value="repeat">Repeat Clients</option>
                <option value="new">New Clients</option>
                <option value="one-time">One-time Clients</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="totalSpent">Sort by: Total Spent</option>
                <option value="totalOrders">Sort by: Total Orders</option>
                <option value="rating">Sort by: Rating</option>
                <option value="name">Sort by: Name</option>
              </select>
            </div>
          </div>
        </div>

        {/* Clients Grid */}
        {filteredClients.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <FaUsers className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No clients found</h3>
            <p className="text-gray-600">No clients match your search criteria</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentClients.map((client) => (
                <ClientCard key={client.id} client={client} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700"
                >
                  <FaArrowLeft />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                      currentPage === i + 1
                        ? "bg-purple-600 text-white"
                        : "border border-gray-300 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700"
                >
                  <FaArrowRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* View Client Modal */}
      <AnimatePresence>
        {showClientModal && selectedClient && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowClientModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Client Details</h2>
                <button
                  onClick={() => setShowClientModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                >
                  <MdClose className="text-2xl" />
                </button>
              </div>

              <div className="p-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 -mx-6 -mt-6 px-6 py-4 mb-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <p className="text-purple-100 text-sm">Client</p>
                      <p className="text-white font-bold text-xl">{selectedClient.name}</p>
                      <p className="text-purple-100 text-sm">{selectedClient.companyName}</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getClientTypeColor(selectedClient.type)}`}>
                      {getClientTypeIcon(selectedClient.type)}
                      <span>{getClientTypeText(selectedClient.type)}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FaEnvelope className="text-purple-600" /> Contact Information
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-gray-900">{selectedClient.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-gray-900">{selectedClient.phone}</p>
                      </div>
                      {selectedClient.alternatePhone && (
                        <div>
                          <p className="text-xs text-gray-500">Alternate Phone</p>
                          <p className="text-gray-900">{selectedClient.alternatePhone}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-xs text-gray-500">GST Number</p>
                        <p className="text-gray-900">{selectedClient.gst || "N/A"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <MdLocationOn className="text-purple-600" /> Address
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <p className="text-gray-900">{selectedClient.address}</p>
                      <p className="text-gray-600">
                        {selectedClient.city}, {selectedClient.state} - {selectedClient.pincode}
                      </p>
                      <p className="text-gray-600">{selectedClient.country}</p>
                    </div>
                  </div>
                </div>

                {/* Order Statistics */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FaShoppingCart className="text-purple-600" /> Order Statistics
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Total Orders</p>
                      <p className="text-xl font-bold text-gray-900">{selectedClient.totalOrders}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Total Spent</p>
                      <p className="text-xl font-bold text-purple-600">₹{(selectedClient.totalSpent / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Avg Order Value</p>
                      <p className="text-lg font-bold text-gray-900">₹{(selectedClient.avgOrderValue / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Rating</p>
                      <div className="flex justify-center">{renderStars(selectedClient.rating)}</div>
                    </div>
                  </div>
                </div>

                {/* Products Purchased */}
                {selectedClient.productsPurchased && selectedClient.productsPurchased.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FaBoxOpen className="text-purple-600" /> Products Purchased
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="space-y-3">
                        {selectedClient.productsPurchased.map((product, idx) => (
                          <div key={idx} className="flex justify-between items-center pb-2 border-b border-gray-200 last:border-0">
                            <div>
                              <p className="font-medium text-gray-900">{product.name}</p>
                              <p className="text-sm text-gray-500">Quantity: {product.quantity}</p>
                            </div>
                            <p className="font-semibold text-purple-600">₹{(product.total / 1000).toFixed(0)}K</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Additional Info */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Payment Terms</p>
                      <p className="text-gray-900">{selectedClient.paymentTerms || "N/A"}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Credit Limit</p>
                      <p className="text-gray-900">₹{(selectedClient.creditLimit / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">First Order</p>
                      <p className="text-gray-900">{selectedClient.firstOrderDate}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Last Interaction</p>
                      <p className="text-gray-900">{selectedClient.lastInteraction}</p>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedClient.notes && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes</h3>
                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                      <p className="text-gray-700">{selectedClient.notes}</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleSendMessage(selectedClient.id, "WhatsApp")}
                    className="flex-1 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp /> Send WhatsApp
                  </button>
                  <button
                    onClick={() => handleSendMessage(selectedClient.id, "Email")}
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <FaEnvelope /> Send Email
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SellerClients;