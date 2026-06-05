// app/api/authbackend/seller/signup/route.js
import connectDB from '@/db/db';
import Seller from '@/models/seller';
import { sendEmail } from '@/lib/emailService';
import { getSellerWelcomeEmail, getAdminSellerNotificationEmail } from '@/lib/emailTemplates';
import { saveFile } from '@/lib/fileUpload';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'bizabc_secret_key_2024';

export async function POST(request) {
  try {
    await connectDB();
    
    const formData = await request.formData();
    
    // Extract text fields
    const companyName = formData.get('companyName');
    const companyEmail = formData.get('companyEmail');
    const companyPhone = formData.get('companyPhone'); // Added phone field
    const companyState = formData.get('companyState');
    const companyCity = formData.get('companyCity');
    const companyCountry = formData.get('companyCountry');
    const companyPincode = formData.get('companyPincode');
    const companyWebsite = formData.get('companyWebsite');
    const companyAddress = formData.get('companyAddress');
    const password = formData.get('password');
    
    // Extract files
    const aadharPanFile = formData.get('aadharPan');
    const isoCertificateFile = formData.get('isoCertificate');
    
    // Validation
    if (!companyName || !companyEmail || !companyPhone || !companyState || !companyCity || 
        !companyPincode || !companyAddress || !password) {
      return NextResponse.json({ 
        error: 'All required fields must be filled including phone number and password' 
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
    if (!emailRegex.test(companyEmail)) {
      return NextResponse.json({ 
        error: 'Please provide a valid company email address' 
      }, { status: 400 });
    }
    
    // Validate phone number (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(companyPhone)) {
      return NextResponse.json({ 
        error: 'Phone number must be 10 digits' 
      }, { status: 400 });
    }
    
    // Validate pincode (6 digits)
    const pincodeRegex = /^[0-9]{6}$/;
    if (!pincodeRegex.test(companyPincode)) {
      return NextResponse.json({ 
        error: 'Pincode must be 6 digits' 
      }, { status: 400 });
    }
    
    // Check if seller already exists
    const existingSeller = await Seller.findOne({ 
      $or: [{ companyEmail }, { companyName }, { phone: companyPhone }] 
    });
    
    if (existingSeller) {
      if (existingSeller.companyEmail === companyEmail) {
        return NextResponse.json({ 
          error: 'Seller already exists with this email address' 
        }, { status: 400 });
      }
      if (existingSeller.companyName === companyName) {
        return NextResponse.json({ 
          error: 'Seller already exists with this company name' 
        }, { status: 400 });
      }
      if (existingSeller.phone === companyPhone) {
        return NextResponse.json({ 
          error: 'Seller already exists with this phone number' 
        }, { status: 400 });
      }
    }
    
    // Upload files and store their info
    let aadharPanData = null;
    let isoCertificateData = null;
    let attachments = [];
    
    // Handle Aadhar/PAN PDF
    if (aadharPanFile && aadharPanFile.size > 0) {
      console.log('📄 Uploading Aadhar/PAN file:', aadharPanFile.name);
      aadharPanData = await saveFile(aadharPanFile, 'seller-documents');
      const filePath = path.join(process.cwd(), 'public', aadharPanData.path);
      
      if (fs.existsSync(filePath)) {
        // Read file as buffer for attachment
        const fileBuffer = fs.readFileSync(filePath);
        attachments.push({
          filename: aadharPanFile.name,
          content: fileBuffer,
          contentType: aadharPanFile.type || 'application/pdf'
        });
        console.log('✅ Aadhar/PAN file attached for admin email');
      }
    }
    
    // Handle ISO Certificate PDF
    if (isoCertificateFile && isoCertificateFile.size > 0) {
      console.log('📄 Uploading ISO Certificate file:', isoCertificateFile.name);
      isoCertificateData = await saveFile(isoCertificateFile, 'seller-documents');
      const filePath = path.join(process.cwd(), 'public', isoCertificateData.path);
      
      if (fs.existsSync(filePath)) {
        // Read file as buffer for attachment
        const fileBuffer = fs.readFileSync(filePath);
        attachments.push({
          filename: isoCertificateFile.name,
          content: fileBuffer,
          contentType: isoCertificateFile.type || 'application/pdf'
        });
        console.log('✅ ISO Certificate file attached for admin email');
      }
    }
    
    console.log(`📎 Total attachments for admin email: ${attachments.length}`);
    
    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create seller with pending approval
    const seller = await Seller.create({
      companyName,
      companyEmail,
      phone: companyPhone, // Added phone field
      state: companyState,
      city: companyCity,
      country: companyCountry,
      pincode: companyPincode,
      companyWebsite: companyWebsite || '',
      companyAddress,
      password: hashedPassword,
      aadharPan: {
        filename: aadharPanData?.filename || '',
        originalName: aadharPanFile?.name || '',
        path: aadharPanData?.path || '',
        size: aadharPanData?.size || 0,
        mimetype: aadharPanData?.mimetype || ''
      },
      isoCertificate: {
        filename: isoCertificateData?.filename || '',
        originalName: isoCertificateFile?.name || '',
        path: isoCertificateData?.path || '',
        size: isoCertificateData?.size || 0,
        mimetype: isoCertificateData?.mimetype || ''
      },
      approvalStatus: 'pending',
      isApproved: false
    });
    
    // Generate JWT Token for seller
    const token = jwt.sign(
      { 
        id: seller._id, 
        email: seller.companyEmail,
        phone: seller.phone, // Added phone to token
        role: 'seller',
        companyName: seller.companyName,
        isApproved: seller.isApproved,
        approvalStatus: seller.approvalStatus
      }, 
      JWT_SECRET, 
      { expiresIn: '7d' }
    );
    
    // Create response with cookie
    const response = NextResponse.json({
      success: true,
      message: 'Seller registration submitted successfully! Awaiting admin approval.',
      seller: {
        id: seller._id,
        companyName: seller.companyName,
        companyEmail: seller.companyEmail,
        phone: seller.phone, // Added phone to response
        state: seller.state,
        city: seller.city,
        country: seller.country,
        pincode: seller.pincode,
        companyWebsite: seller.companyWebsite,
        companyAddress: seller.companyAddress,
        approvalStatus: seller.approvalStatus,
        isApproved: seller.isApproved,
        createdAt: seller.createdAt
      },
      token: token
    }, { status: 201 });
    
    // Set HTTP-only cookie with token
    response.cookies.set('sellerToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/'
    });
    
    // 1. Send welcome email to seller
    try {
      console.log('📧 Sending welcome email to seller:', companyEmail);
      const sellerEmailHtml = getSellerWelcomeEmail({
        companyName,
        companyEmail,
        companyPhone, // Added phone to email template
        city: companyCity,
        approvalStatus: 'pending'
      });
      
      await sendEmail({
        to: companyEmail,
        subject: 'Seller Registration Received - BizABC',
        html: sellerEmailHtml
      });
      console.log('✅ Welcome email sent to seller');
    } catch (emailError) {
      console.error('❌ Seller welcome email failed:', emailError);
    }
    
    // 2. Send notification to ADMIN with PDF attachments
    try {
      console.log('📧 Sending admin notification with attachments...');
      
      const adminEmailHtml = getAdminSellerNotificationEmail(
        {
          _id: seller._id,
          companyName,
          companyEmail,
          phone: companyPhone, // Added phone to admin notification
          state: companyState,
          city: companyCity,
          country: companyCountry,
          pincode: companyPincode,
          companyWebsite: companyWebsite || 'Not provided',
          companyAddress,
          createdAt: seller.createdAt
        },
        {
          aadharPan: aadharPanData ? {
            originalName: aadharPanFile.name,
            size: aadharPanData.size
          } : null,
          isoCertificate: isoCertificateData ? {
            originalName: isoCertificateFile.name,
            size: isoCertificateData.size
          } : null
        }
      );
      
      const adminEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_EMAILS || 'admin@bizabc.com';
      console.log('📧 Admin email will be sent to:', adminEmail);
      console.log('📎 Number of attachments:', attachments.length);
      
      const adminEmailResult = await sendEmail({
        to: adminEmail,
        subject: `🚨 URGENT: New Seller Registration - ${companyName} requires verification`,
        html: adminEmailHtml,
        attachments: attachments
      });
      
      if (adminEmailResult.success) {
        console.log('✅ Admin notification sent successfully with PDF attachments');
      } else {
        console.error('❌ Admin email failed:', adminEmailResult.error);
      }
    } catch (adminEmailError) {
      console.error('❌ Admin notification failed:', adminEmailError);
    }
    
    return response;
    
  } catch (error) {
    console.error('❌ Seller signup error:', error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      let fieldName = field;
      if (field === 'companyEmail') fieldName = 'email';
      if (field === 'phone') fieldName = 'phone number';
      return NextResponse.json({ 
        error: `A seller already exists with this ${fieldName}` 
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
      error: error.message || 'Failed to register seller' 
    }, { status: 500 });
  }
}