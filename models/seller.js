// models/Seller.js
import mongoose from 'mongoose';

const sellerSchema = new mongoose.Schema({
  // Company Information
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    unique: true,
    index: true
  },
  
  companyEmail: {
    type: String,
    required: [true, 'Company email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid company email'
    ]
  },

  phone:{
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [
      /^[0-9]{10}$/,
      'Phone number must be 10 digits'
    ]
  },
  
  // Location Information
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true
  },
  
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true
  },
  
  country: {
    type: String,
    required: [true, 'Country is required'],
    default: 'India',
    trim: true
  },
  
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
    trim: true,
    match: [
      /^[0-9]{6}$/,
      'Pincode must be 6 digits'
    ]
  },
  
  companyWebsite: {
    type: String,
    trim: true,
    default: ''
  },
  
  companyAddress: {
    type: String,
    required: [true, 'Company address is required'],
    trim: true
  },
  
  // Contact Person Details (Made optional)
  contactPerson: {
    name: {
      type: String,
      default: ''
    },
    phone: {
      type: String,
      default: ''
    },
    designation: {
      type: String,
      default: 'Owner'
    }
  },
  
  // Document Verification (Simplified)
  aadharPan: {
    filename: { type: String, default: '' },
    originalName: { type: String, default: '' },
    path: { type: String, default: '' },
    size: { type: Number, default: 0 },
    mimetype: { type: String, default: '' }
  },
  
  isoCertificate: {
    filename: { type: String, default: '' },
    originalName: { type: String, default: '' },
    path: { type: String, default: '' },
    size: { type: Number, default: 0 },
    mimetype: { type: String, default: '' }
  },
  
  // Account Status & Approval Workflow
  approvalStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending'
  },
  
  isApproved: {
    type: Boolean,
    default: false
  },
  
  rejectionReason: {
    type: String,
    default: null
  },
  
  // Account Security
  password: {
    type: String,
    required: [true, 'Password is required'],
    select: false
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true  // This automatically handles createdAt and updatedAt
});

// Remove the problematic pre-save middleware
// The timestamps: true already handles updatedAt automatically

// Instance method to get public profile
sellerSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    companyName: this.companyName,
    companyEmail: this.companyEmail,
    state: this.state,
    city: this.city,
    country: this.country,
    pincode: this.pincode,
    companyWebsite: this.companyWebsite,
    companyAddress: this.companyAddress,
    approvalStatus: this.approvalStatus,
    isApproved: this.isApproved,
    createdAt: this.createdAt
  };
};

// Static method to check if email exists
sellerSchema.statics.emailExists = async function(email) {
  const seller = await this.findOne({ companyEmail: email });
  return !!seller;
};

const Seller = mongoose.models.Seller || mongoose.model('Seller', sellerSchema);
export default Seller;