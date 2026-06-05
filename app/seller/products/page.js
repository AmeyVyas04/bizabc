"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaStar,
  FaStarHalf,
  FaBoxOpen,
  FaSearch,
  FaFilter,
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaImage,
  FaTags,
  FaRupeeSign,
  FaChartLine,
  FaUsers,
  FaThumbsUp,
  FaComments,
  FaShareAlt,
  FaWhatsapp,
  FaCopy,
  FaEyeSlash,
  FaToggleOn,
  FaToggleOff
} from "react-icons/fa";
import {
  MdClose,
  MdVerified,
  MdDashboard,
  MdWarning,
  MdDelete,
  MdEdit,
  MdRemoveRedEye
} from "react-icons/md";
import { useRouter } from "next/navigation";
import { GrStarOutline } from "react-icons/gr";
import BizzABCNavbar from "@/navfooter/navbar";
import BizzABCFooter from "@/navfooter/footer";

const SellerProducts = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(9);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // Form state for edit product
  const [editProduct, setEditProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    unit: "piece",
    description: "",
    status: "active",
    images: []
  });

  useEffect(() => {
    // Simulate fetching products from API
    const fetchProducts = async () => {
      setLoading(true);
      setTimeout(() => {
        setProducts(dummyProducts);
        setLoading(false);
      }, 1000);
    };
    
    fetchProducts();
  }, []);

  // Dummy products data
  const dummyProducts = [
    {
      id: "1",
      name: "Industrial Steel Sheets",
      category: "Raw Materials",
      price: 25000,
      originalPrice: 28000,
      stock: 500,
      unit: "ton",
      description: "High-quality industrial steel sheets perfect for manufacturing and construction. Corrosion-resistant and durable.",
      status: "active",
      views: 1250,
      inquiries: 45,
      rating: 4.5,
      totalReviews: 28,
      createdAt: "2024-01-10",
      images: [],
      sku: "STL-001",
      tags: ["steel", "industrial", "construction"]
    },
    {
      id: "2",
      name: "Electronic Components Bundle",
      category: "Electronics",
      price: 1750,
      originalPrice: 2000,
      stock: 1000,
      unit: "piece",
      description: "Complete bundle of essential electronic components for DIY projects and repairs. Includes resistors, capacitors, and ICs.",
      status: "active",
      views: 890,
      inquiries: 32,
      rating: 4.8,
      totalReviews: 42,
      createdAt: "2024-01-12",
      images: [],
      sku: "ELE-002",
      tags: ["electronics", "components", "DIY"]
    },
    {
      id: "3",
      name: "Eco-friendly Packaging Roll",
      category: "Packaging",
      price: 850,
      originalPrice: 1000,
      stock: 2000,
      unit: "roll",
      description: "Biodegradable eco-friendly packaging rolls made from recycled materials. Perfect for sustainable businesses.",
      status: "inactive",
      views: 450,
      inquiries: 18,
      rating: 4.2,
      totalReviews: 15,
      createdAt: "2024-01-15",
      images: [],
      sku: "PKG-003",
      tags: ["eco-friendly", "packaging", "biodegradable"]
    },
    {
      id: "4",
      name: "Industrial Grade Adhesive",
      category: "Chemicals",
      price: 3500,
      originalPrice: 4000,
      stock: 300,
      unit: "liter",
      description: "High-strength industrial adhesive for heavy-duty applications. Fast curing and weather resistant.",
      status: "active",
      views: 320,
      inquiries: 12,
      rating: 4.6,
      totalReviews: 9,
      createdAt: "2024-01-18",
      images: [],
      sku: "CHM-004",
      tags: ["adhesive", "industrial", "chemicals"]
    },
    {
      id: "5",
      name: "Precision Measurement Tools",
      category: "Tools",
      price: 12500,
      originalPrice: 15000,
      stock: 150,
      unit: "set",
      description: "Professional precision measurement tools set including calipers, micrometers, and gauges.",
      status: "active",
      views: 560,
      inquiries: 24,
      rating: 4.9,
      totalReviews: 32,
      createdAt: "2024-01-20",
      images: [],
      sku: "TLS-005",
      tags: ["tools", "measurement", "precision"]
    },
    {
      id: "6",
      name: "Safety Equipment Kit",
      category: "Safety",
      price: 2800,
      originalPrice: 3500,
      stock: 800,
      unit: "kit",
      description: "Complete safety equipment kit including helmet, gloves, vest, and safety glasses.",
      status: "inactive",
      views: 210,
      inquiries: 8,
      rating: 4.3,
      totalReviews: 14,
      createdAt: "2024-01-22",
      images: [],
      sku: "SAF-006",
      tags: ["safety", "equipment", "protection"]
    },
    {
      id: "7",
      name: "Hydraulic Cylinder",
      category: "Machinery",
      price: 18500,
      originalPrice: 22000,
      stock: 75,
      unit: "piece",
      description: "Heavy-duty hydraulic cylinder for industrial machinery. High pressure rating and durable construction.",
      status: "active",
      views: 430,
      inquiries: 16,
      rating: 4.7,
      totalReviews: 21,
      createdAt: "2024-01-25",
      images: [],
      sku: "MCH-007",
      tags: ["machinery", "hydraulic", "industrial"]
    },
    {
      id: "8",
      name: "Packaging Straps",
      category: "Packaging",
      price: 450,
      originalPrice: 600,
      stock: 5000,
      unit: "roll",
      description: "Heavy-duty packaging straps for securing pallets and boxes. High tensile strength.",
      status: "active",
      views: 280,
      inquiries: 11,
      rating: 4.4,
      totalReviews: 18,
      createdAt: "2024-01-28",
      images: [],
      sku: "PKG-008",
      tags: ["packaging", "straps", "industrial"]
    },
    {
      id: "9",
      name: "LED Display Panels",
      category: "Electronics",
      price: 5500,
      originalPrice: 7000,
      stock: 200,
      unit: "piece",
      description: "High-brightness LED display panels for digital signage and advertising.",
      status: "active",
      views: 670,
      inquiries: 29,
      rating: 4.6,
      totalReviews: 25,
      createdAt: "2024-01-30",
      images: [],
      sku: "ELE-009",
      tags: ["electronics", "led", "display"]
    }
  ];

  const categories = ["All", "Raw Materials", "Electronics", "Packaging", "Chemicals", "Tools", "Safety", "Machinery"];

  const getStatusColor = (status) => {
    return status === "active" 
      ? "bg-green-100 text-green-800" 
      : "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    return status === "active" 
      ? <FaCheckCircle className="text-green-600" /> 
      : <FaTimesCircle className="text-gray-600" />;
  };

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

  const handleAddProduct = () => {
    alert("Add new product feature will be implemented soon!");
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setEditProduct({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      unit: product.unit,
      description: product.description,
      status: product.status,
      images: product.images || []
    });
    setShowEditModal(true);
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    setUpdatingId(selectedProduct.id);
    // Simulate API call
    setTimeout(() => {
      // Update product in state
      const updatedProducts = products.map(p => 
        p.id === selectedProduct.id 
          ? { ...p, ...editProduct }
          : p
      );
      setProducts(updatedProducts);
      setUpdatingId(null);
      setShowEditModal(false);
      alert("Product updated successfully!");
    }, 1500);
  };

  const handleDeleteProduct = async (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    setDeletingId(selectedProduct.id);
    // Simulate API call
    setTimeout(() => {
      const updatedProducts = products.filter(p => p.id !== selectedProduct.id);
      setProducts(updatedProducts);
      setDeletingId(null);
      setShowDeleteModal(false);
      alert("Product deleted successfully!");
    }, 1500);
  };

  const handleToggleStatus = async (product) => {
    const newStatus = product.status === "active" ? "inactive" : "active";
    // Simulate API call
    setTimeout(() => {
      const updatedProducts = products.map(p =>
        p.id === product.id
          ? { ...p, status: newStatus }
          : p
      );
      setProducts(updatedProducts);
      alert(`Product ${newStatus === "active" ? "activated" : "deactivated"} successfully!`);
    }, 500);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const ProductCard = ({ product }) => {
    const discount = product.originalPrice ? 
      Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300"
      >
        {/* Image Placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
          <FaBoxOpen className="text-5xl text-purple-400" />
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
              {discount}% OFF
            </div>
          )}
          <button
            onClick={() => handleToggleStatus(product)}
            className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all"
            title={product.status === "active" ? "Deactivate" : "Activate"}
          >
            {product.status === "active" ? (
              <FaToggleOn className="text-green-600 text-xl" />
            ) : (
              <FaToggleOff className="text-gray-400 text-xl" />
            )}
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-bold text-gray-900 text-lg line-clamp-1">{product.name}</h3>
              <p className="text-xs text-gray-500">SKU: {product.sku}</p>
            </div>
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(product.status)}`}>
              {getStatusIcon(product.status)}
              <span>{product.status}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-xs text-gray-600">({product.totalReviews} reviews)</span>
          </div>

          {/* Category & Stock */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs">
              {product.category}
            </span>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs">
              Stock: {product.stock} {product.unit}s
            </span>
          </div>

          {/* Price */}
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-purple-600">₹{product.price.toLocaleString()}</span>
              <span className="text-sm text-gray-400">/{product.unit}</span>
            </div>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Stats */}
          <div className="flex justify-between text-xs text-gray-500 mb-4 pb-3 border-b border-gray-100">
            <span className="flex items-center gap-1"><FaEye /> {product.views} views</span>
            <span className="flex items-center gap-1"><FaComments /> {product.inquiries} inquiries</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                setSelectedProduct(product);
                setShowViewModal(true);
              }}
              className="flex-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
            >
              <FaEye /> View
            </button>
            <button
              onClick={() => handleEditProduct(product)}
              className="flex-1 px-3 py-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors flex items-center justify-center gap-2"
            >
              <FaEdit /> Edit
            </button>
            <button
              onClick={() => handleDeleteProduct(product)}
              disabled={deletingId === product.id}
              className="flex-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {deletingId === product.id ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
              ) : (
                <FaTrash />
              )}
              Delete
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
          <p className="text-gray-700">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
   <>
   <BizzABCNavbar/>
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Products</h1>
              <p className="text-gray-600 text-sm sm:text-base mt-1">Manage your product catalog</p>
            </div>
            <button
              onClick={handleAddProduct}
              className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <FaPlus /> Add New Product
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 sm:mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products by name, SKU or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="all">All Categories</option>
                {categories.filter(c => c !== "All").map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaBoxOpen className="text-blue-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">{products.length}</span>
            </div>
            <p className="text-gray-600 text-sm">Total Products</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaCheckCircle className="text-green-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {products.filter(p => p.status === "active").length}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Active Products</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaStar className="text-yellow-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {(products.reduce((sum, p) => sum + p.rating, 0) / products.length || 0).toFixed(1)}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Avg. Rating</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FaEye className="text-purple-500 text-xl" />
              <span className="text-2xl font-bold text-gray-900">
                {products.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
              </span>
            </div>
            <p className="text-gray-600 text-sm">Total Views</p>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <FaBoxOpen className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-600">Add your first product to get started</p>
            <button
              onClick={handleAddProduct}
              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg inline-flex items-center gap-2"
            >
              <FaPlus /> Add Product
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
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

      {/* View Product Modal */}
      <AnimatePresence>
        {showViewModal && selectedProduct && (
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
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Product Details</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                >
                  <MdClose className="text-2xl" />
                </button>
              </div>

              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left Column - Image */}
                  <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl h-64 flex items-center justify-center">
                    <FaBoxOpen className="text-7xl text-purple-400" />
                  </div>

                  {/* Right Column - Info */}
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(selectedProduct.status)}`}>
                        {getStatusIcon(selectedProduct.status)}
                        <span>{selectedProduct.status}</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm mb-2">SKU: {selectedProduct.sku}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center">
                        {renderStars(selectedProduct.rating)}
                      </div>
                      <span className="text-gray-600">({selectedProduct.totalReviews} reviews)</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-3xl font-bold text-purple-600">₹{selectedProduct.price.toLocaleString()}</p>
                      {selectedProduct.originalPrice && (
                        <p className="text-gray-400 line-through">₹{selectedProduct.originalPrice.toLocaleString()}</p>
                      )}
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Category:</span>
                        <span className="font-medium text-gray-900">{selectedProduct.category}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Stock:</span>
                        <span className="font-medium text-gray-900">{selectedProduct.stock} {selectedProduct.unit}s</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Views:</span>
                        <span className="font-medium text-gray-900">{selectedProduct.views}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Inquiries:</span>
                        <span className="font-medium text-gray-900">{selectedProduct.inquiries}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium text-gray-900">{selectedProduct.createdAt}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setShowViewModal(false);
                          handleEditProduct(selectedProduct);
                        }}
                        className="flex-1 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                      >
                        Edit Product
                      </button>
                      <button
                        onClick={() => {
                          setShowViewModal(false);
                          handleDeleteProduct(selectedProduct);
                        }}
                        className="flex-1 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
                      >
                        Delete Product
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-600">{selectedProduct.description}</p>
                </div>

                {/* Tags */}
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.tags?.map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Product Modal */}
      <AnimatePresence>
        {showEditModal && selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Edit Product</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                >
                  <MdClose className="text-2xl" />
                </button>
              </div>

              <form onSubmit={handleUpdateProduct} className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                    <input
                      type="text"
                      value={editProduct.name}
                      onChange={(e) => setEditProduct({...editProduct, name: e.target.value})}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                      <select
                        value={editProduct.category}
                        onChange={(e) => setEditProduct({...editProduct, category: e.target.value})}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                      >
                        <option value="">Select Category</option>
                        {categories.filter(c => c !== "All").map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Unit *</label>
                      <select
                        value={editProduct.unit}
                        onChange={(e) => setEditProduct({...editProduct, unit: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                      >
                        <option value="piece">Piece</option>
                        <option value="kg">Kilogram (kg)</option>
                        <option value="ton">Ton</option>
                        <option value="roll">Roll</option>
                        <option value="liter">Liter</option>
                        <option value="set">Set</option>
                        <option value="kit">Kit</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                      <input
                        type="number"
                        value={editProduct.price}
                        onChange={(e) => setEditProduct({...editProduct, price: e.target.value})}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity *</label>
                      <input
                        type="number"
                        value={editProduct.stock}
                        onChange={(e) => setEditProduct({...editProduct, stock: e.target.value})}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      rows="3"
                      value={editProduct.description}
                      onChange={(e) => setEditProduct({...editProduct, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={editProduct.status}
                      onChange={(e) => setEditProduct({...editProduct, status: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none text-gray-900"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={updatingId === selectedProduct.id}
                    className="flex-1 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                  >
                    {updatingId === selectedProduct.id ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Updating...
                      </div>
                    ) : (
                      "Update Product"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MdWarning className="text-3xl text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Product</h3>
                <p className="text-gray-600 mb-4">
                  Are you sure you want to delete <strong className="text-gray-900">{selectedProduct.name}</strong>? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={confirmDelete}
                    disabled={deletingId === selectedProduct.id}
                    className="flex-1 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    {deletingId === selectedProduct.id ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                    ) : (
                      "Yes, Delete"
                    )}
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    <BizzABCFooter/>
    </>
  );
};

export default SellerProducts;