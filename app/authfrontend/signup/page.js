"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaGlobe,
  FaMapMarkerAlt,
  FaCity,
  FaFlag,
  FaCloudUploadAlt,
  FaCheckCircle,
  FaStore,
  FaUserFriends,
  FaIdCard,
  FaCertificate,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";
import {
  MdLocationCity,
  MdPinDrop,
  MdBusinessCenter,
  MdVerified,
} from "react-icons/md";
import { RiGovernmentLine, RiSecurePaymentLine } from "react-icons/ri";
import Link from "next/link";
import BizzABCNavbar from "@/navfooter/navbar";
import BizzABCFooter from "@/navfooter/footer";

const BizzABCSignup = () => {
  const [userType, setUserType] = useState("buyer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    // Buyer fields
    buyerName: "",
    buyerEmail: "",
    buyerPhone: "",
    buyerState: "",
    buyerCity: "",
    buyerPincode: "",
    buyerPassword: "",
    buyerConfirmPassword: "",
    // Seller fields
    companyName: "",
    companyEmail: "",
    companyPhone: "", // Added phone for seller
    companyState: "",
    companyCity: "",
    companyCountry: "India",
    companyPincode: "",
    companyWebsite: "",
    companyAddress: "",
    companyPassword: "",
    companyConfirmPassword: "",
    // Verification files
    aadharPan: null,
    isoCertificate: null,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setErrorMessage("");
  };

  // Buyer Signup Handler
  const handleBuyerSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Validation
      if (!formData.buyerName || !formData.buyerEmail || !formData.buyerPhone || 
          !formData.buyerState || !formData.buyerCity || !formData.buyerPincode ||
          !formData.buyerPassword || !formData.buyerConfirmPassword) {
        throw new Error("Please fill in all buyer fields");
      }

      // Validate password match
      if (formData.buyerPassword !== formData.buyerConfirmPassword) {
        throw new Error("Passwords do not match");
      }

      // Validate password strength (min 6 characters)
      if (formData.buyerPassword.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      // Validate email format
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(formData.buyerEmail)) {
        throw new Error("Please enter a valid email address");
      }

      // Validate phone (10 digits)
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.buyerPhone)) {
        throw new Error("Phone number must be 10 digits");
      }

      // Validate pincode (6 digits)
      const pincodeRegex = /^[0-9]{6}$/;
      if (!pincodeRegex.test(formData.buyerPincode)) {
        throw new Error("Pincode must be 6 digits");
      }

      // API call
      const response = await fetch("/api/authbackend/buyer/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          buyerName: formData.buyerName,
          buyerEmail: formData.buyerEmail,
          buyerPhone: formData.buyerPhone,
          buyerState: formData.buyerState,
          buyerCity: formData.buyerCity,
          buyerPincode: formData.buyerPincode,
          password: formData.buyerPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setFormData((prev) => ({
          ...prev,
          buyerName: "",
          buyerEmail: "",
          buyerPhone: "",
          buyerState: "",
          buyerCity: "",
          buyerPincode: "",
          buyerPassword: "",
          buyerConfirmPassword: "",
        }));
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          window.location.href = "/buyer/dashboard";
        }, 2000);
      } else {
        throw new Error(data.error || "Failed to create buyer account");
      }
    } catch (error) {
      console.error("Buyer signup error:", error);
      setErrorMessage(error.message);
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Seller Signup Handler
  const handleSellerSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Validation
      if (!formData.companyName || !formData.companyEmail || !formData.companyPhone ||
          !formData.companyState || !formData.companyCity || !formData.companyPincode || 
          !formData.companyAddress || !formData.companyPassword || !formData.companyConfirmPassword) {
        throw new Error("Please fill in all required seller fields");
      }

      // Validate password match
      if (formData.companyPassword !== formData.companyConfirmPassword) {
        throw new Error("Passwords do not match");
      }

      // Validate password strength (min 6 characters)
      if (formData.companyPassword.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      // Validate email format
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(formData.companyEmail)) {
        throw new Error("Please enter a valid company email address");
      }

      // Validate phone (10 digits)
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(formData.companyPhone)) {
        throw new Error("Phone number must be 10 digits");
      }

      // Validate pincode (6 digits)
      const pincodeRegex = /^[0-9]{6}$/;
      if (!pincodeRegex.test(formData.companyPincode)) {
        throw new Error("Pincode must be 6 digits");
      }

      // Validate files
      if (!formData.aadharPan || !formData.isoCertificate) {
        throw new Error("Please upload both Aadhar/PAN and ISO certificate");
      }

      // Validate file types
      const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(formData.aadharPan.type)) {
        throw new Error("Aadhar/PAN must be PDF, JPG, or PNG");
      }
      if (!allowedTypes.includes(formData.isoCertificate.type)) {
        throw new Error("ISO Certificate must be PDF, JPG, or PNG");
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024;
      if (formData.aadharPan.size > maxSize) {
        throw new Error("Aadhar/PAN file size must be less than 5MB");
      }
      if (formData.isoCertificate.size > maxSize) {
        throw new Error("ISO Certificate file size must be less than 5MB");
      }

      // Create FormData
      const formDataToSend = new FormData();
      formDataToSend.append("companyName", formData.companyName);
      formDataToSend.append("companyEmail", formData.companyEmail);
      formDataToSend.append("companyPhone", formData.companyPhone); // Added phone
      formDataToSend.append("companyState", formData.companyState);
      formDataToSend.append("companyCity", formData.companyCity);
      formDataToSend.append("companyCountry", formData.companyCountry);
      formDataToSend.append("companyPincode", formData.companyPincode);
      formDataToSend.append("companyWebsite", formData.companyWebsite);
      formDataToSend.append("companyAddress", formData.companyAddress);
      formDataToSend.append("password", formData.companyPassword);
      formDataToSend.append("aadharPan", formData.aadharPan);
      formDataToSend.append("isoCertificate", formData.isoCertificate);

      // API call
      const response = await fetch("/api/authbackend/seller/signup", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        setFormData((prev) => ({
          ...prev,
          companyName: "",
          companyEmail: "",
          companyPhone: "",
          companyState: "",
          companyCity: "",
          companyCountry: "India",
          companyPincode: "",
          companyWebsite: "",
          companyAddress: "",
          companyPassword: "",
          companyConfirmPassword: "",
          aadharPan: null,
          isoCertificate: null,
        }));
        
        const fileInputs = document.querySelectorAll('input[type="file"]');
        fileInputs.forEach((input) => { input.value = ""; });
        
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
        
        // Redirect to seller dashboard after 2 seconds
        setTimeout(() => {
          window.location.href = "/seller/dashboard";
        }, 2000);
      } else {
        throw new Error(data.error || "Failed to register seller");
      }
    } catch (error) {
      console.error("Seller signup error:", error);
      setErrorMessage(error.message);
      setTimeout(() => setErrorMessage(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.08 } },
  };

  return (
   <>
   <BizzABCNavbar/>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-amber-600 bg-clip-text text-transparent">
            BizABC
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Join India's fastest growing B2B marketplace
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center mb-10"
        >
          <div className="bg-white/80 backdrop-blur-sm p-1.5 rounded-2xl shadow-lg flex gap-2 border border-gray-200">
            <button
              onClick={() => { setUserType("buyer"); setErrorMessage(""); }}
              className={`px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                userType === "buyer"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <FaUserFriends className="text-lg" />
              <span>Sign up as Buyer</span>
            </button>
            <button
              onClick={() => { setUserType("seller"); setErrorMessage(""); }}
              className={`px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                userType === "seller"
                  ? "bg-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
              }`}
            >
              <FaStore className="text-lg" />
              <span>Sign up as Seller</span>
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-center"
            >
              {errorMessage}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          <div className="relative">
            <div className={`h-2 w-full ${
              userType === "buyer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-purple-500 to-purple-600"
            }`} />

            <div className="p-6 sm:p-8 md:p-10">
              <AnimatePresence mode="wait">
                {userType === "buyer" ? (
                  <motion.form
                    key="buyer-form"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    onSubmit={handleBuyerSubmit}
                    className="space-y-6"
                  >
                    <motion.div variants={fadeInUp} className="text-center mb-6">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Buyer Registration
                      </h2>
                      <p className="text-gray-500 mt-1">
                        Discover quality products & verified sellers
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaUser className="text-blue-500" /> Full Name <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="buyerName" value={formData.buyerName} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="Rajesh Kumar" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaEnvelope className="text-blue-500" /> Email <span className="text-red-500">*</span>
                        </label>
                        <input type="email" name="buyerEmail" value={formData.buyerEmail} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="rajesh@example.com" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaPhone className="text-blue-500" /> Phone <span className="text-red-500">*</span>
                        </label>
                        <input type="tel" name="buyerPhone" value={formData.buyerPhone} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="9876543210" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <RiGovernmentLine className="text-blue-500" /> State <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="buyerState" value={formData.buyerState} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="Maharashtra" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <MdLocationCity className="text-blue-500" /> City <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="buyerCity" value={formData.buyerCity} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="Mumbai" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <MdPinDrop className="text-blue-500" /> Pincode <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="buyerPincode" value={formData.buyerPincode} onChange={handleChange} required maxLength="6"
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none"
                          placeholder="400001" />
                      </motion.div>

                      {/* Password Field */}
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaLock className="text-blue-500" /> Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input type={showPassword ? "text" : "password"} name="buyerPassword" value={formData.buyerPassword} onChange={handleChange} required
                            className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none pr-12"
                            placeholder="Min 6 characters" />
                          <button type="button" onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        </div>
                      </motion.div>

                      {/* Confirm Password Field */}
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaLock className="text-blue-500" /> Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input type={showConfirmPassword ? "text" : "password"} name="buyerConfirmPassword" value={formData.buyerConfirmPassword} onChange={handleChange} required
                            className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none pr-12"
                            placeholder="Confirm your password" />
                          <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        </div>
                      </motion.div>
                    </div>

                    {/* Login Link for Buyer */}
                    <motion.div variants={fadeInUp} className="text-center mt-4">
                      <p className="text-gray-600">
                        Already have a buyer account?{" "}
                        <Link 
                          href="/authfrontend/login/buyer" 
                          className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1 group"
                        >
                          Login here 
                          <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </p>
                    </motion.div>

                    <motion.div variants={fadeInUp} className="pt-4">
                      <button type="submit" disabled={isSubmitting}
                        className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                          isSubmitting ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl"
                        }`}>
                        {isSubmitting ? (
                          <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating Account...</>
                        ) : ( <><FaCheckCircle /> Create Buyer Account</> )}
                      </button>
                    </motion.div>
                  </motion.form>
                ) : (
                  <motion.form
                    key="seller-form"
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    onSubmit={handleSellerSubmit}
                    className="space-y-6"
                  >
                    <motion.div variants={fadeInUp} className="text-center mb-6">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Seller Registration</h2>
                      <p className="text-gray-500 mt-1">Reach thousands of buyers & grow your business</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <MdBusinessCenter className="text-purple-500" /> Company Name <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="RK Enterprises Pvt Ltd" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaEnvelope className="text-purple-500" /> Company Email <span className="text-red-500">*</span>
                        </label>
                        <input type="email" name="companyEmail" value={formData.companyEmail} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="contact@rkenterprises.com" />
                      </motion.div>

                      {/* Phone Field for Seller - NEW */}
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaPhone className="text-purple-500" /> Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input type="tel" name="companyPhone" value={formData.companyPhone} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="9876543210" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <RiGovernmentLine className="text-purple-500" /> State <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="companyState" value={formData.companyState} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="Gujarat" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <MdLocationCity className="text-purple-500" /> City <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="companyCity" value={formData.companyCity} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="Ahmedabad" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaFlag className="text-purple-500" /> Country <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="companyCountry" value={formData.companyCountry} onChange={handleChange} required
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="India" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <MdPinDrop className="text-purple-500" /> Pincode <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="companyPincode" value={formData.companyPincode} onChange={handleChange} required maxLength="6"
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="380001" />
                      </motion.div>

                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaGlobe className="text-purple-500" /> Company Website <span className="text-gray-400 text-xs">(Optional)</span>
                        </label>
                        <input type="url" name="companyWebsite" value={formData.companyWebsite} onChange={handleChange}
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="https://rkenterprises.com" />
                      </motion.div>

                      {/* Password Field for Seller */}
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaLock className="text-purple-500" /> Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input type={showPassword ? "text" : "password"} name="companyPassword" value={formData.companyPassword} onChange={handleChange} required
                            className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none pr-12"
                            placeholder="Min 6 characters" />
                          <button type="button" onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        </div>
                      </motion.div>

                      {/* Confirm Password for Seller */}
                      <motion.div variants={fadeInUp}>
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaLock className="text-purple-500" /> Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input type={showConfirmPassword ? "text" : "password"} name="companyConfirmPassword" value={formData.companyConfirmPassword} onChange={handleChange} required
                            className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none pr-12"
                            placeholder="Confirm your password" />
                          <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        </div>
                      </motion.div>

                      <motion.div variants={fadeInUp} className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                          <FaMapMarkerAlt className="text-purple-500" /> Company Address <span className="text-red-500">*</span>
                        </label>
                        <textarea name="companyAddress" value={formData.companyAddress} onChange={handleChange} required rows="2"
                          className="w-full text-black px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
                          placeholder="123, Business Park, Main Road, Near City Center" />
                      </motion.div>

                      <motion.div variants={fadeInUp} className="md:col-span-2 bg-gray-50 rounded-2xl p-5 border border-gray-200">
                        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                          <MdVerified className="text-purple-600 text-xl" />
                          Verification Documents (For Trust & Credibility)
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                              <FaIdCard className="text-purple-500" /> Aadhar / PAN Card <span className="text-red-500">*</span>
                            </label>
                            <input type="file" name="aadharPan" onChange={handleChange} required accept=".pdf,.jpg,.jpeg,.png"
                              className="w-full text-black px-4 py-2.5 rounded-xl border border-gray-200 bg-white file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
                            <p className="text-xs text-gray-500 mt-1">Upload PDF/Image (Max 5MB)</p>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                              <FaCertificate className="text-purple-500" /> ISO / Company Registration <span className="text-red-500">*</span>
                            </label>
                            <input type="file" name="isoCertificate" onChange={handleChange} required accept=".pdf,.jpg,.jpeg,.png"
                              className="w-full text-black px-4 py-2.5 rounded-xl border border-gray-200 bg-white file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
                            <p className="text-xs text-gray-500 mt-1">ISO, GST, or other registration certificate</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Login Link for Seller */}
                    <motion.div variants={fadeInUp} className="text-center mt-4">
                      <p className="text-gray-600">
                        Already have a seller account?{" "}
                        <Link 
                          href="/authfrontend/login/seller" 
                          className="text-purple-600 hover:text-purple-700 font-semibold inline-flex items-center gap-1 group"
                        >
                          Login here 
                          <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </p>
                    </motion.div>

                    <motion.div variants={fadeInUp} className="pt-4">
                      <button type="submit" disabled={isSubmitting}
                        className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                          isSubmitting ? "bg-purple-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-xl"
                        }`}>
                        {isSubmitting ? (
                          <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Registering Business...</>
                        ) : ( <><MdVerified /> Register as Seller</> )}
                      </button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm sm:text-base"
                  >
                    <FaCheckCircle className="text-white" />
                    {userType === "buyer"
                      ? "Account created! Redirecting to dashboard... 🎉"
                      : "Seller profile submitted! Redirecting to dashboard... ✅"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-gray-500 text-sm flex flex-wrap justify-center gap-6"
        >
          <span className="flex items-center gap-1"><FaCheckCircle className="text-green-500" /> 100% Secure Data</span>
          <span className="flex items-center gap-1"><MdVerified className="text-blue-500" /> Verified Sellers Only</span>
          <span className="flex items-center gap-1"><RiSecurePaymentLine className="text-purple-500" /> Buyer Protection</span>
        </motion.div>
      </div>
    </div>
    <BizzABCFooter/>
    </>
  );
};

export default BizzABCSignup;