// app/api/auth/me/seller/route.js
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/db/db';
import Seller from '@/models/seller';

const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function GET(request) {
  try {
    // Get token from cookies
    const token = request.cookies.get('sellerToken')?.value;
    
    if (!token) {
      return NextResponse.json({ 
        success: false,
        error: 'Not authenticated',
        code: 'NO_TOKEN'
      }, { status: 401 });
    }
    
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    if (!decoded || decoded.role !== 'seller') {
      return NextResponse.json({ 
        success: false,
        error: 'Invalid token',
        code: 'INVALID_TOKEN'
      }, { status: 401 });
    }
    
    // Connect to database
    await connectDB();
    
    // Find seller
    const seller = await Seller.findById(decoded.id).select('-password');
    
    if (!seller) {
      return NextResponse.json({ 
        success: false,
        error: 'Seller not found',
        code: 'SELLER_NOT_FOUND'
      }, { status: 404 });
    }
    
    // Check if seller can access dashboard (BOTH conditions must be true)
    const canAccessDashboard = seller.isApproved === true && seller.approvalStatus === 'approved';
    
    // If not approved, return appropriate response
    if (!canAccessDashboard) {
      let message = '';
      let statusCode = 403;
      
      switch (seller.approvalStatus) {
        case 'pending':
          message = 'Your account is pending admin approval. Please wait for verification.';
          break;
        case 'rejected':
          message = `Your account has been rejected. Reason: ${seller.rejectionReason || 'No reason provided'}`;
          break;
        case 'suspended':
          message = 'Your account has been suspended. Please contact support.';
          break;
        default:
          message = 'Your account does not have dashboard access. Please contact support.';
      }
      
      return NextResponse.json({ 
        success: false,
        error: message,
        code: 'ACCESS_DENIED',
        approvalStatus: seller.approvalStatus,
        isApproved: seller.isApproved,
        canAccessDashboard: false
      }, { status: statusCode });
    }
    
    // Return seller data with dashboard access granted
    return NextResponse.json({
      success: true,
      canAccessDashboard: true,
      user: {
        id: seller._id,
        name: seller.companyName,
        email: seller.companyEmail,
        role: 'seller',
        state: seller.state,
        city: seller.city,
        country: seller.country,
        pincode: seller.pincode,
        companyWebsite: seller.companyWebsite,
        companyAddress: seller.companyAddress,
        phone: seller.phone,
        approvalStatus: seller.approvalStatus,
        isApproved: seller.isApproved,
        createdAt: seller.createdAt
      }
    });
    
  } catch (error) {
    console.error('Error fetching seller data:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ 
        success: false,
        error: 'Invalid token',
        code: 'INVALID_TOKEN'
      }, { status: 401 });
    }
    
    if (error.name === 'TokenExpiredError') {
      return NextResponse.json({ 
        success: false,
        error: 'Token expired. Please login again.',
        code: 'TOKEN_EXPIRED'
      }, { status: 401 });
    }
    
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error',
      code: 'SERVER_ERROR'
    }, { status: 500 });
  }
}