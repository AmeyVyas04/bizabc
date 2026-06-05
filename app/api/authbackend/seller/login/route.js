// app/api/authbackend/seller/login/route.js
import { NextResponse } from 'next/server';
import connectDB from '@/db/db';
import Seller from '@/models/seller';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function POST(request) {
  try {
    console.log('Seller login started...');
    
    // Connect to MongoDB
    await connectDB();
    
    // Parse request body
    const body = await request.json();
    const { email, phone, password } = body;
    
    console.log('Login attempt for email:', email, 'phone:', phone);
    
    // Validation
    if (!email || !phone || !password) {
      return NextResponse.json({ 
        error: 'Email, phone number, and password are required' 
      }, { status: 400 });
    }
    
    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        error: 'Please provide a valid email address' 
      }, { status: 400 });
    }
    
    // Validate phone number (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json({ 
        error: 'Please provide a valid 10-digit phone number' 
      }, { status: 400 });
    }
    
    // Find seller by email AND phone - FIXED: using 'phone' instead of 'companyPhone'
    const seller = await Seller.findOne({ 
      companyEmail: email.toLowerCase(),
      phone: phone  // Changed from companyPhone to phone
    }).select('+password'); // Ensure password is selected
    
    if (!seller) {
      console.log('Seller not found with email:', email, 'and phone:', phone);
      return NextResponse.json({ 
        error: 'Invalid email, phone number, or password' 
      }, { status: 401 });
    }
    
    console.log('Seller found:', seller.companyEmail);
    
    // Check if seller is approved
    if (!seller.isApproved) {
      console.log('Seller not approved yet:', seller.companyEmail);
      return NextResponse.json({ 
        error: 'Your account is pending admin approval. You will be notified via email once approved.' 
      }, { status: 403 });
    }
    
    // Verify password
    const isPasswordValid = await bcrypt.compare(password, seller.password);
    
    if (!isPasswordValid) {
      console.log('Invalid password for seller:', email);
      return NextResponse.json({ 
        error: 'Invalid email, phone number, or password' 
      }, { status: 401 });
    }
    
    console.log('Password verified for seller:', email);
    
    // Generate JWT Token
    const token = jwt.sign(
      { 
        id: seller._id, 
        email: seller.companyEmail,
        phone: seller.phone,
        role: 'seller',
        companyName: seller.companyName,
        isApproved: seller.isApproved,
        approvalStatus: seller.approvalStatus
      }, 
      JWT_SECRET, 
      { expiresIn: '7d' }
    );
    
    // Create response with user data
    const response = NextResponse.json({
      success: true,
      message: 'Login successful! Welcome back.',
      user: {
        id: seller._id,
        companyName: seller.companyName,
        email: seller.companyEmail,
        phone: seller.phone, // Changed from companyPhone to phone
        state: seller.state,
        city: seller.city,
        country: seller.country,
        pincode: seller.pincode,
        companyWebsite: seller.companyWebsite,
        companyAddress: seller.companyAddress,
        approvalStatus: seller.approvalStatus,
        isApproved: seller.isApproved,
        role: 'seller',
        createdAt: seller.createdAt
      }
    });
    
    // Set HTTP-only cookie
    response.cookies.set('sellerToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/'
    });
    
    console.log('Seller login successful:', seller.companyEmail);
    return response;
    
  } catch (error) {
    console.error('Seller login error:', error);
    
    return NextResponse.json({ 
      error: error.message || 'Login failed. Please try again.' 
    }, { status: 500 });
  }
}