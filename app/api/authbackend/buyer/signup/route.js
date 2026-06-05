// app/api/authbackend/buyer/signup/route.js
import connectDB from '@/db/db';
import Buyer from '@/models/buyers';
import { sendEmail } from '@/lib/emailService';
import { getBuyerWelcomeEmail } from '@/lib/emailTemplates';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// JWT Secret (store in .env.local)
const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function POST(request) {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Parse request body
    const body = await request.json();
    const { 
      buyerName, 
      buyerEmail, 
      buyerPhone, 
      buyerState, 
      buyerCity, 
      buyerPincode,
      password
    } = body;
    
    // Validation - Check if all required fields are present
    if (!buyerName || !buyerEmail || !buyerPhone || !buyerState || !buyerCity || !buyerPincode || !password) {
      return NextResponse.json({ 
        error: 'All fields are required including password' 
      }, { status: 400 });
    }
    
    // Validate password length
    if (password.length < 6) {
      return NextResponse.json({ 
        error: 'Password must be at least 6 characters' 
      }, { status: 400 });
    }
    
    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(buyerEmail)) {
      return NextResponse.json({ 
        error: 'Please provide a valid email address' 
      }, { status: 400 });
    }
    
    // Validate phone number (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(buyerPhone)) {
      return NextResponse.json({ 
        error: 'Phone number must be 10 digits' 
      }, { status: 400 });
    }
    
    // Validate pincode (6 digits)
    const pincodeRegex = /^[0-9]{6}$/;
    if (!pincodeRegex.test(buyerPincode)) {
      return NextResponse.json({ 
        error: 'Pincode must be 6 digits' 
      }, { status: 400 });
    }
    
    // Check if buyer already exists with same email
    const existingEmail = await Buyer.findOne({ email: buyerEmail.toLowerCase() });
    if (existingEmail) {
      return NextResponse.json({ 
        error: 'A buyer already exists with this email address' 
      }, { status: 400 });
    }
    
    // Check if buyer already exists with same phone
    const existingPhone = await Buyer.findOne({ phone: buyerPhone });
    if (existingPhone) {
      return NextResponse.json({ 
        error: 'A buyer already exists with this phone number' 
      }, { status: 400 });
    }
    
    // Hash the password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create new buyer with hashed password
    const buyer = await Buyer.create({
      name: buyerName.trim(),
      email: buyerEmail.toLowerCase().trim(),
      phone: buyerPhone,
      state: buyerState.trim(),
      city: buyerCity.trim(),
      pincode: buyerPincode,
      password: hashedPassword,
      isActive: true
    });
    
    // Generate JWT Token
    const token = jwt.sign(
      { 
        id: buyer._id, 
        email: buyer.email,
        role: 'buyer',
        name: buyer.name
      }, 
      JWT_SECRET, 
      { expiresIn: '7d' }
    );
    
    // Set cookie with token
    const response = NextResponse.json({
      success: true,
      message: 'Buyer account created successfully! Welcome to BizABC.',
      buyer: {
        id: buyer._id,
        name: buyer.name,
        email: buyer.email,
        phone: buyer.phone,
        state: buyer.state,
        city: buyer.city,
        pincode: buyer.pincode,
        createdAt: buyer.createdAt
      }
    }, { status: 201 });
    
    // Set HTTP-only cookie
    response.cookies.set('buyertoken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
      path: '/'
    });
    
    // Send welcome email to buyer (don't wait for it)
    try {
      const emailHtml = getBuyerWelcomeEmail({
        name: buyer.name,
        email: buyer.email,
        city: buyer.city,
        createdAt: buyer.createdAt
      });
      
      await sendEmail({
        to: buyer.email,
        subject: 'Welcome to BizABC! 🎉 Start Your B2B Journey Today',
        html: emailHtml
      });
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
      // Don't fail the request if email fails
    }
    
    return response;
    
  } catch (error) {
    console.error('Buyer signup error:', error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return NextResponse.json({ 
        error: `A buyer already exists with this ${field === 'email' ? 'email address' : 'phone number'}` 
      }, { status: 400 });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return NextResponse.json({ 
        error: validationErrors.join(', ') 
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      error: error.message || 'Failed to create buyer account. Please try again.' 
    }, { status: 500 });
  }
}