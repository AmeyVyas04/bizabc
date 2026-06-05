// app/api/auth/me/buyer/route.js
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/db/db';
import Buyer from '@/models/buyers';

const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function GET(request) {
  try {
    // Get token from cookies
    const token = request.cookies.get('buyertoken')?.value;
    
    if (!token) {
      return NextResponse.json({ 
        error: 'Not authenticated' 
      }, { status: 401 });
    }
    
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (!decoded || decoded.role !== 'buyer') {
      return NextResponse.json({ 
        error: 'Invalid token' 
      }, { status: 401 });
    }
    
    // Connect to database
    await connectDB();
    
    // Find buyer
    const buyer = await Buyer.findById(decoded.id).select('-password');
    
    if (!buyer) {
      return NextResponse.json({ 
        error: 'Buyer not found' 
      }, { status: 404 });
    }
    
    // Return buyer data
    return NextResponse.json({
      success: true,
      user: {
        id: buyer._id,
        name: buyer.name,
        email: buyer.email,
        phone: buyer.phone,
        role: 'buyer',
        state: buyer.state,
        city: buyer.city,
        pincode: buyer.pincode,
        createdAt: buyer.createdAt
      }
    });
    
  } catch (error) {
    console.error('Error fetching buyer data:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ 
        error: 'Invalid token' 
      }, { status: 401 });
    }
    
    if (error.name === 'TokenExpiredError') {
      return NextResponse.json({ 
        error: 'Token expired' 
      }, { status: 401 });
    }
    
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}