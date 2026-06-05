"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaEye,
  FaEdit,
  FaPaperPlane,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaComments,
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaBoxOpen,
  FaSearch,
  FaFileInvoice,
  FaWallet,
  FaArrowLeft,
  FaArrowRight,
  FaStar,
  FaStarHalf,
  FaStarOutline
} from "react-icons/fa";
import {
  MdDone,
  MdPending,
  MdClose,
  MdStar,
  MdStarHalf,
  MdStarOutline
} from "react-icons/md";
import BizzABCFooter from "@/navfooter/footer";
import BizzABCNavbar from "@/navfooter/navbar";

const SellerQuotations = () => {
  const [loading, setLoading] = useState(true);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [quotationsPerPage] = useState(6);
  const [quotations, setQuotations] = useState([]);
  const [sendingId, setSendingId] = useState(null);

  useEffect(() => {
    // Simulate fetching quotations from API
    const fetchQuotations = async () => {
      setLoading(true);
      setTimeout(() => {
        setQuotations(dummyQuotations);
        setLoading(false);
      }, 1000);
    };
    
    fetchQuotations();
  }, []);

  // Dummy quotations data
  const dummyQuotations = [
    {
      id: "1",
      quotationNumber: "QT/2024/001",
      buyerName: "RK Industries",
      buyerEmail: "contact@rkindustries.com",
      buyerPhone: "9876543210",
      buyerCompany: "RK Industries Pvt Ltd",
      productName: "Industrial Steel Sheets",
      quantity: 100,
      unit: "ton",
      pricePerUnit: 25000,
      subtotal: 2500000,
      tax: 18,
      taxAmount: 450000,
      discount: 5,
      discountAmount: 125000,
      shippingCost: 50000,
      totalAmount: 2875000,
      status: "approved",
      validUntil: "2024-02-15",
      createdAt: "2024-01-15",
      notes: "Please deliver within 15 days",
      terms: "Payment within 30 days",
      buyerRating: 4.5
    },
    {
      id: "2",
      quotationNumber: "QT/2024/002",
      buyerName: "Tech Solutions Ltd",
      buyerEmail: "info@techsolutions.com",
      buyerPhone: "9876543211",
      buyerCompany: "Tech Solutions Ltd",
      productName: "Electronic Components Bundle",
      quantity: 500,
      unit: "piece",
      pricePerUnit: 1750,
      subtotal: 875000,
      tax: 18,
      taxAmount: 157500,
      discount: 10,
      discountAmount: 87500,
      shippingCost: 25000,
      totalAmount: 970000,
      status: "pending",
      validUntil: "2024-02-20",
      createdAt: "2024-01-16",
      notes: "Need urgent delivery",
      terms: "50% advance payment",
      buyerRating: 4.8
    },
    {
      id: "3",
      quotationNumber: "QT/2024/003",
      buyerName: "EcoPack India",
      buyerEmail: "sales@ecopack.com",
      buyerPhone: "9876543212",
      buyerCompany: "EcoPack India",
      productName: "Eco-friendly Packaging Roll",
      quantity: 1000,
      unit: "roll",
      pricePerUnit: 850,
      subtotal: 850000,
      tax: 18,
      taxAmount: 153000,
      discount: 0,
      discountAmount: 0,
      shippingCost: 15000,
      totalAmount: 1018000,
      status: "negotiating",
      validUntil: "2024-02-10",
      createdAt: "2024-01-14",
      notes: "Looking for bulk discount",
      terms: "Net 45 days",
      buyerRating: 4.2
    },
    {
      id: "4",
      quotationNumber: "QT/2024/004",
      buyerName: "Mumbai Traders",
      buyerEmail: "contact@mumbaitraders.com",
      buyerPhone: "9876543213",
      buyerCompany: "Mumbai Traders",
      productName: "Industrial Steel Sheets",
      quantity: 50,
      unit: "ton",
      pricePerUnit: 25000,
      subtotal: 1250000,
      tax: 18,
      taxAmount: 225000,
      discount: 8,
      discountAmount: 100000,
      shippingCost: 30000,
      totalAmount: 1405000,
      status: "rejected",
      validUntil: "2024-02-05",
      createdAt: "2024-01-12",
      notes: "Price negotiation failed",
      terms: "Standard terms",
      buyerRating: 3.8
    },
    {
      id: "5",
      quotationNumber: "QT/2024/005",
      buyerName: "Delhi Metals",
      buyerEmail: "info@delhimetals.com",
      buyerPhone: "9876543214",
      buyerCompany: "Delhi Metals Pvt Ltd",
      productName: "Industrial Steel Sheets",
      quantity: 200,
      unit: "ton",
      pricePerUnit: 24500,
      subtotal: 4900000,
      tax: 18,
      taxAmount: 882000,
      discount: 12,
      discountAmount: 588000,
      shippingCost: 75000,
      totalAmount: 5269000,
      status: "approved",
      validUntil: "2024-02-25",
      createdAt: "2024-01-18",
      notes: "Regular bulk order",
      terms: "Letter of Credit",
      buyerRating: 4.7
    },
    {
      id: "6",
      quotationNumber: "QT/2024/006",
      buyerName: "Bangalore Electronics",
      buyerEmail: "sales@blrelectronics.com",
      buyerPhone: "9876543215",
      buyerCompany: "Bangalore Electronics",
      productName: "Electronic Components Bundle",
      quantity: 1000,
      unit: "piece",
      pricePerUnit: 1700,
      subtotal: 1700000,
      tax: 18,
      taxAmount: 306000,
      discount: 15,
      discountAmount: 255000,
      shippingCost: 40000,
      totalAmount: 1791000,
      status: "pending",
      validUntil: "2024-02-28",
      createdAt: "2024-01-20",
      notes: "Sample testing required",
      terms: "Payment after delivery",
      buyerRating: 4.9
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "approved": return "bg-green-100 text-green-800 border-green-200";
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "negotiating": return "bg-blue-100 text-blue-800 border-blue-200";
      case "rejected": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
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

  const getStatusText = (status) => {
    switch(status) {
      case "approved": return "Approved";
      case "pending": return "Pending";
      case "negotiating": return "Negotiating";
      case "rejected": return "Rejected";
      default: return status;
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<MdStar key={i} className="text-yellow-400 text-sm" />);
    }
    if (hasHalfStar) {
      stars.push(<MdStarHalf key="half" className="text-yellow-400 text-sm" />);
    }
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<MdStarOutline key={`empty-${i}`} className="text-gray-300 text-sm" />);
    }
    return stars;
  };

  const handleSendQuotation = async (quotationId) => {
    setSendingId(quotationId);
    // Simulate API call - will be implemented later
    setTimeout(() => {
      alert(`Quotation ${quotationId} will be sent to the buyer. (Feature coming soon)`);
      setSendingId(null);
    }, 1500);
  };

  const handleEditQuotation = (quotation) => {
    alert(`Edit quotation ${quotation.quotationNumber} (Feature coming soon)`);
  };

  const handleCreateNew = () => {
    alert("Create new quotation feature will be implemented soon!");
  };

  // Filter quotations
  const filteredQuotations = quotations.filter(quote => {
    const matchesSearch = quote.buyerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          quote.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          quote.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || quote.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const indexOfLastQuote = currentPage * quotationsPerPage;
  const indexOfFirstQuote = indexOfLastQuote - quotationsPerPage;
  const currentQuotations = filteredQuotations.slice(indexOfFirstQuote, indexOfLastQuote);
  const totalPages = Math.ceil(filteredQuotations.length / quotationsPerPage);

  const QuotationCard = ({ quotation }) => {
    const finalTotal = quotation.subtotal + quotation.taxAmount - quotation.discountAmount + quotation.shippingCost;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <p className="text-purple-100 text-xs sm:text-sm">Quotation Number</p>
              <p className="text-white font-bold text-sm sm:text-base">{quotation.quotationNumber}</p>
            </div>
            <div className={`flex items-center gap-2 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(quotation.status)}`}>
              {getStatusIcon(quotation.status)}
              <span>{getStatusText(quotation.status)}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          {/* Buyer Info */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <FaBuilding className="text-purple-600 text-lg sm:text-xl" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate">{quotation.buyerName}</h3>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mt-1">
                <span className="flex items-center gap-1"><FaEnvelope className="text-xs" /> {quotation.buyerEmail}</span>
                <span className="flex items-center gap-1"><FaPhone className="text-xs" /> {quotation.buyerPhone}</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {renderStars(quotation.buyerRating)}
                <span className="text-xs text-gray-500 ml-1">({quotation.buyerRating})</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="border-t border-gray-100 pt-4 mb-4">
            <div className="flex flex-col sm:flex-row justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">Product</p>
                <p className="font-semibold text-gray-800 text-sm sm:text-base">{quotation.productName}</p>
                <p className="text-xs text-gray-500">{quotation.quantity} {quotation.unit}s @ ₹{quotation.pricePerUnit.toLocaleString()}/{quotation.unit}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-gray-500">Total Amount</p>
                <p className="font-bold text-purple-600 text-lg sm:text-xl">₹{finalTotal.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Valid till: {quotation.validUntil}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              onClick={() => {
                setSelectedQuotation(quotation);
                setShowViewModal(true);
              }}
              className="flex-1 sm:flex-none px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
            >
              <FaEye className="text-sm" /> View
            </button>
            <button
              onClick={() => handleEditQuotation(quotation)}
              className="flex-1 sm:flex-none px-3 py-2 bg-yellow-50 text-yellow-600 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors flex items-center justify-center gap-2"
            >
              <FaEdit className="text-sm" /> Edit
            </button>
            <button
              onClick={() => handleSendQuotation(quotation.id)}
              disabled={sendingId === quotation.id}
              className="flex-1 sm:flex-none px-3 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {sendingId === quotation.id ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
              ) : (
                <FaPaperPlane className="text-sm" />
              )}
              Send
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
          <p className="text-gray-600">Loading quotations...</p>
        </div>
      </div>
    );
  }

  return (
    <>
    <BizzABCNavbar />
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Quotations</h1>
              <p className="text-gray-500 text-sm sm:text-base mt-1">Manage and track all your quotations</p>
            </div>
            <button
              onClick={handleCreateNew}
              className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <FaPlus /> Create New Quotation
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by buyer, product or quotation number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              {["all", "pending", "approved", "negotiating", "rejected"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    statusFilter === status
                      ? "bg-purple-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaFileInvoice className="text-blue-500 text-xl" />
              <span className="text-2xl font-bold text-gray-800">{quotations.length}</span>
            </div>
            <p className="text-gray-600 text-sm">Total Quotations</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <MdDone className="text-green-500 text-xl" />
              <span className="text-2xl font-bold text-gray-800">
                {quotations.filter(q => q.status === "approved").length}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Approved</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <MdPending className="text-yellow-500 text-xl" />
              <span className="text-2xl font-bold text-gray-800">
                {quotations.filter(q => q.status === "pending").length}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Pending</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaWallet className="text-purple-500 text-xl" />
              <span className="text-lg font-bold text-gray-800">
                ₹{quotations.reduce((sum, q) => sum + q.totalAmount, 0).toLocaleString()}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Total Value</p>
          </div>
        </div>

        {/* Quotations Grid */}
        {filteredQuotations.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <FaFileInvoice className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No quotations found</h3>
            <p className="text-gray-500">Create your first quotation to get started</p>
            <button
              onClick={handleCreateNew}
              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg inline-flex items-center gap-2"
            >
              <FaPlus /> Create Quotation
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentQuotations.map((quotation) => (
                <QuotationCard key={quotation.id} quotation={quotation} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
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
                        : "border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <FaArrowRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* View Quotation Modal */}
      <AnimatePresence>
        {showViewModal && selectedQuotation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowViewModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Quotation Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MdClose className="text-2xl" />
                </button>
              </div>

              <div className="p-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 -mx-6 -mt-6 px-6 py-4 mb-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <p className="text-purple-100 text-sm">Quotation Number</p>
                      <p className="text-white font-bold text-xl">{selectedQuotation.quotationNumber}</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedQuotation.status)}`}>
                      {getStatusIcon(selectedQuotation.status)}
                      <span>{getStatusText(selectedQuotation.status)}</span>
                    </div>
                  </div>
                </div>

                {/* Buyer Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FaBuilding className="text-purple-600" /> Buyer Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium text-gray-800">{selectedQuotation.buyerName}</p>
                    <p className="text-gray-600 text-sm mt-1">{selectedQuotation.buyerCompany}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><FaEnvelope /> {selectedQuotation.buyerEmail}</span>
                      <span className="flex items-center gap-1"><FaPhone /> {selectedQuotation.buyerPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Product Information */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <FaBoxOpen className="text-purple-600" /> Product Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="font-medium text-gray-800">{selectedQuotation.productName}</p>
                    <p className="text-gray-600 text-sm mt-1">
                      Quantity: {selectedQuotation.quantity} {selectedQuotation.unit}s
                    </p>
                    <p className="text-gray-600 text-sm">
                      Price: ₹{selectedQuotation.pricePerUnit.toLocaleString()}/{selectedQuotation.unit}
                    </p>
                  </div>
                </div>

                {/* Pricing Details */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Pricing Details</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">₹{selectedQuotation.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax ({selectedQuotation.tax}%):</span>
                      <span className="font-medium">₹{selectedQuotation.taxAmount.toLocaleString()}</span>
                    </div>
                    {selectedQuotation.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount ({selectedQuotation.discount}%):</span>
                        <span>-₹{selectedQuotation.discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping:</span>
                      <span className="font-medium">₹{selectedQuotation.shippingCost.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2">
                      <div className="flex justify-between font-bold">
                        <span>Total Amount:</span>
                        <span className="text-purple-600">₹{selectedQuotation.totalAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms & Notes */}
                {(selectedQuotation.notes || selectedQuotation.terms) && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Terms & Notes</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {selectedQuotation.notes && (
                        <div className="mb-2">
                          <p className="text-sm font-medium text-gray-700">Notes:</p>
                          <p className="text-sm text-gray-600">{selectedQuotation.notes}</p>
                        </div>
                      )}
                      {selectedQuotation.terms && (
                        <div>
                          <p className="text-sm font-medium text-gray-700">Terms:</p>
                          <p className="text-sm text-gray-600">{selectedQuotation.terms}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Valid Until */}
                <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span>Created: {selectedQuotation.createdAt}</span>
                  <span>Valid Until: {selectedQuotation.validUntil}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => handleEditQuotation(selectedQuotation)}
                    className="flex-1 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                  >
                    Edit Quotation
                  </button>
                  <button
                    onClick={() => handleSendQuotation(selectedQuotation.id)}
                    className="flex-1 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
                  >
                    Send to Buyer
                  </button>
                </div>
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

export default SellerQuotations;