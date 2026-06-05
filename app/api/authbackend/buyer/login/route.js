// app/api/authbackend/buyer/login/route.js
import { NextResponse } from 'next/server';
import connectDB from '@/db/db';
import Buyer from '@/models/buyers';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function POST(request) {
  try {
    console.log('Buyer login started...');
    
    // Connect to MongoDB
    await connectDB();
    
    // Parse request body
    const body = await request.json();
    const { email, password } = body;
    
    console.log('Login attempt for email:', email);
    
    // Validation
    if (!email || !password) {
      return NextResponse.json({ 
        error: 'Email and password are required' 
      }, { status: 400 });
    }
    
    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ 
        error: 'Please provide a valid email address' 
      }, { status: 400 });
    }
    
    // Find buyer by email - explicitly include password field
    const buyer = await Buyer.findOne({ email: email.toLowerCase() }).select('+password');
    
    if (!buyer) {
      console.log('Buyer not found with email:', email);
      return NextResponse.json({ 
        error: 'Invalid email or password' 
      }, { status: 401 });
    }
    
    console.log('Buyer found:', buyer.email);
    console.log('Has password field:', !!buyer.password);
    
    // Check if buyer is active
    if (buyer.isActive === false) {
      return NextResponse.json({ 
        error: 'Your account is deactivated. Please contact support.' 
      }, { status: 403 });
    }
    
    // Verify password - add null check
    if (!buyer.password) {
      console.error('Buyer password is missing in database for:', email);
      return NextResponse.json({ 
        error: 'Account setup incomplete. Please contact support.' 
      }, { status: 500 });
    }
    
    // Compare password
    const isPasswordValid = await bcrypt.compare(password, buyer.password);
    
    if (!isPasswordValid) {
      console.log('Invalid password for buyer:', email);
      return NextResponse.json({ 
        error: 'Invalid email or password' 
      }, { status: 401 });
    }
    
    console.log('Password verified for buyer:', email);
    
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
    
    // Create response with user data (exclude password)
    const response = NextResponse.json({
      success: true,
      message: 'Login successful! Welcome back.',
      user: {
        id: buyer._id,
        name: buyer.name,
        email: buyer.email,
        phone: buyer.phone,
        state: buyer.state,
        city: buyer.city,
        pincode: buyer.pincode,
        role: 'buyer',
        createdAt: buyer.createdAt
      }
    });
    
    // Set HTTP-only cookie (same as signup)
    response.cookies.set('buyertoken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/'
    });
    
    console.log('Buyer login successful:', buyer.email);
    return response;
    
  } catch (error) {
    console.error('Buyer login error:', error);
    
    return NextResponse.json({ 
      error: error.message || 'Login failed. Please try again.' 
    }, { status: 500 });
  }
}