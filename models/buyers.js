// models/Buyer.js
import mongoose from 'mongoose';

const buyerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email address'
    ]
  },
  
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true,
    match: [
      /^[0-9]{10}$/,
      'Phone number must be 10 digits'
    ]
  },
  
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
  
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
    trim: true,
    match: [
      /^[0-9]{6}$/,
      'Pincode must be 6 digits'
    ]
  },
  
  // Password field (will be hashed in backend)
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't return password by default
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Instance method to get public profile
buyerSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    state: this.state,
    city: this.city,
    pincode: this.pincode,
    createdAt: this.createdAt
  };
};

// Static method to check if email exists
buyerSchema.statics.emailExists = async function(email) {
  const buyer = await this.findOne({ email });
  return !!buyer;
};

// Static method to check if phone exists
buyerSchema.statics.phoneExists = async function(phone) {
  const buyer = await this.findOne({ phone });
  return !!buyer;
};

const Buyer = mongoose.models.Buyer || mongoose.model('Buyer', buyerSchema);
export default Buyer;