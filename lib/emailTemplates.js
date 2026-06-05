// lib/emailTemplates.js

export const getBuyerWelcomeEmail = (userData) => {
  const { name, email, city, createdAt } = userData;
  const date = new Date(createdAt).toLocaleDateString('en-IN');
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to BizABC</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f4f7fb;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          padding: 40px 30px;
          text-align: center;
        }
        .logo {
          font-size: 48px;
          font-weight: bold;
          color: white;
          margin-bottom: 10px;
        }
        .logo span {
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .content {
          padding: 40px 30px;
        }
        .welcome-text {
          font-size: 28px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 20px;
        }
        .message {
          color: #4b5563;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .details-card {
          background: linear-gradient(135deg, #f3f4f6, #ffffff);
          border-radius: 16px;
          padding: 20px;
          margin: 20px 0;
          border-left: 4px solid #2563eb;
        }
        .detail-item {
          margin: 10px 0;
          color: #374151;
        }
        .detail-label {
          font-weight: 600;
          color: #2563eb;
        }
        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          color: white;
          padding: 14px 32px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          margin: 20px 0;
        }
        .features {
          display: flex;
          justify-content: space-between;
          margin: 30px 0;
          gap: 15px;
        }
        .feature {
          flex: 1;
          text-align: center;
          padding: 15px;
          background: #f9fafb;
          border-radius: 12px;
        }
        .feature-icon {
          font-size: 32px;
          margin-bottom: 10px;
        }
        .footer {
          background: #f9fafb;
          padding: 30px;
          text-align: center;
          color: #6b7280;
          font-size: 12px;
        }
        @media (max-width: 480px) {
          .features {
            flex-direction: column;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Biz<span>ABC</span></div>
          <p style="color: #e0e7ff; margin-top: 10px;">India's Trusted B2B Marketplace</p>
        </div>
        
        <div class="content">
          <div class="welcome-text">Welcome to BizABC, ${name}! 🎉</div>
          
          <div class="message">
            Thank you for joining BizABC - India's fastest growing B2B marketplace. 
            We're thrilled to have you on board and can't wait to help you discover 
            quality products from verified sellers across the country.
          </div>
          
          <div class="details-card">
            <div class="detail-item"><span class="detail-label">Name:</span> ${name}</div>
            <div class="detail-item"><span class="detail-label">Email:</span> ${email}</div>
            <div class="detail-item"><span class="detail-label">Location:</span> ${city}</div>
            <div class="detail-item"><span class="detail-label">Registered on:</span> ${date}</div>
          </div>
          
          <div class="features">
            <div class="feature">
              <div class="feature-icon">🛍️</div>
              <div><strong>50,000+</strong><br/>Products</div>
            </div>
            <div class="feature">
              <div class="feature-icon">✅</div>
              <div><strong>Verified</strong><br/>Sellers</div>
            </div>
            <div class="feature">
              <div class="feature-icon">🔒</div>
              <div><strong>Secure</strong><br/>Payments</div>
            </div>
          </div>
          
          <div style="text-align: center;">
            <a href="https://bizabc.com/dashboard" class="cta-button">Start Exploring →</a>
          </div>
          
          <div class="message" style="font-size: 14px; text-align: center;">
            Need help? Contact our support team at <strong>support@bizabc.com</strong>
          </div>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 BizABC. All rights reserved.</p>
          <p>Building business connections, creating opportunities.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const getSellerWelcomeEmail = (userData) => {
  const { companyName, companyEmail, city, approvalStatus } = userData;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Seller Registration Received - BizABC</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f4f7fb;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          padding: 40px 30px;
          text-align: center;
        }
        .logo {
          font-size: 48px;
          font-weight: bold;
          color: white;
        }
        .content {
          padding: 40px 30px;
        }
        .status-badge {
          display: inline-block;
          background: #fef3c7;
          color: #d97706;
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          margin: 20px 0;
        }
        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          padding: 14px 32px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
        }
        .footer {
          background: #f9fafb;
          padding: 30px;
          text-align: center;
          color: #6b7280;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">BizABC</div>
          <p style="color: #e9d5ff; margin-top: 10px;">Seller Partnership</p>
        </div>
        
        <div class="content">
          <h2>Hello ${companyName}! 👋</h2>
          
          <p>Thank you for registering as a seller on BizABC. We've received your application and our team is reviewing it.</p>
          
          <div class="status-badge">⏳ Status: Pending Verification</div>
          
          <p><strong>What's next?</strong></p>
          <ul>
            <li>Our verification team will review your documents (1-2 business days)</li>
            <li>You'll receive an email once your account is approved</li>
            <li>After approval, you can start listing products and reaching buyers</li>
          </ul>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://bizabc.com/seller/login" class="cta-button">Track Application →</a>
          </div>
          
          <p style="color: #6b7280; font-size: 14px;">For any questions, contact us at sellers@bizabc.com</p>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 BizABC. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};
// lib/emailTemplates.js - Add this new function

export const getAdminSellerNotificationEmail = (sellerData, documents) => {
  const { 
    companyName, 
    companyEmail, 
    state, 
    city, 
    country, 
    pincode, 
    companyWebsite, 
    companyAddress,
    createdAt 
  } = sellerData;
  
  const date = new Date(createdAt).toLocaleString('en-IN');
  const adminDashboardUrl = `${process.env.NEXTAUTH_URL}/admin/sellers/${sellerData._id}`;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Seller Registration - Action Required</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f0f4f8;
        }
        .container {
          max-width: 700px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #dc2626, #991b1b);
          padding: 30px;
          text-align: center;
        }
        .logo {
          font-size: 42px;
          font-weight: bold;
          color: white;
        }
        .badge {
          display: inline-block;
          background: #fef3c7;
          color: #d97706;
          padding: 5px 12px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 600;
          margin-top: 10px;
        }
        .content {
          padding: 30px;
        }
        .alert-box {
          background: #fef2f2;
          border-left: 4px solid #dc2626;
          padding: 15px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
          margin: 20px 0 15px 0;
          padding-bottom: 8px;
          border-bottom: 2px solid #e5e7eb;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 12px;
          background: #f9fafb;
          padding: 20px;
          border-radius: 12px;
          margin: 15px 0;
        }
        .info-label {
          font-weight: 600;
          color: #4b5563;
        }
        .info-value {
          color: #1f2937;
        }
        .documents-list {
          background: #f9fafb;
          padding: 20px;
          border-radius: 12px;
          margin: 15px 0;
        }
        .doc-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          margin: 8px 0;
          background: white;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
        }
        .doc-icon {
          font-size: 24px;
        }
        .doc-name {
          flex: 1;
          color: #374151;
        }
        .doc-size {
          color: #6b7280;
          font-size: 12px;
        }
        .action-buttons {
          display: flex;
          gap: 15px;
          margin: 30px 0;
          justify-content: center;
        }
        .btn-approve {
          display: inline-block;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
        }
        .btn-reject {
          display: inline-block;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
        }
        .btn-view {
          display: inline-block;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          padding: 12px 24px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
        }
        .footer {
          background: #f9fafb;
          padding: 20px;
          text-align: center;
          color: #6b7280;
          font-size: 12px;
        }
        @media (max-width: 640px) {
          .info-grid {
            grid-template-columns: 1fr;
            gap: 8px;
          }
          .action-buttons {
            flex-direction: column;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">BizABC</div>
          <div class="badge">⚠️ ACTION REQUIRED - PENDING VERIFICATION</div>
        </div>
        
        <div class="content">
          <h2 style="color: #dc2626; margin-top: 0;">New Seller Registration!</h2>
          
          <div class="alert-box">
            <strong>🚨 Attention Admin:</strong> A new seller has registered and is waiting for verification. 
            Please review their details and documents.
          </div>
          
          <!-- Company Information -->
          <div class="section-title">📋 Company Information</div>
          <div class="info-grid">
            <div class="info-label">Company Name:</div>
            <div class="info-value"><strong>${companyName}</strong></div>
            
            <div class="info-label">Company Email:</div>
            <div class="info-value">${companyEmail}</div>
            
            <div class="info-label">Website:</div>
            <div class="info-value">${companyWebsite || 'Not provided'}</div>
            
            <div class="info-label">Address:</div>
            <div class="info-value">${companyAddress}</div>
            
            <div class="info-label">Location:</div>
            <div class="info-value">${city}, ${state}, ${country} - ${pincode}</div>
            
            <div class="info-label">Registered On:</div>
            <div class="info-value">${date}</div>
          </div>
          
          <!-- Documents Section -->
          <div class="section-title">📎 Verification Documents</div>
          <div class="documents-list">
            ${documents.aadharPan ? `
              <div class="doc-item">
                <div class="doc-icon">🪪</div>
                <div class="doc-name"><strong>Aadhar / PAN Card</strong><br/>${documents.aadharPan.originalName}</div>
                <div class="doc-size">${(documents.aadharPan.size / 1024).toFixed(2)} KB</div>
              </div>
            ` : '<div class="doc-item">⚠️ Aadhar/PAN not uploaded</div>'}
            
            ${documents.isoCertificate ? `
              <div class="doc-item">
                <div class="doc-icon">📜</div>
                <div class="doc-name"><strong>ISO / Company Registration</strong><br/>${documents.isoCertificate.originalName}</div>
                <div class="doc-size">${(documents.isoCertificate.size / 1024).toFixed(2)} KB</div>
              </div>
            ` : '<div class="doc-item">⚠️ ISO Certificate not uploaded</div>'}
          </div>
          
          <!-- Action Buttons -->
          <div class="section-title">⚡ Quick Actions</div>
          <div class="action-buttons">
            <a href="${adminDashboardUrl}?action=approve" class="btn-approve">✓ Approve Seller</a>
            <a href="${adminDashboardUrl}?action=reject" class="btn-reject">✗ Reject Seller</a>
            <a href="${adminDashboardUrl}" class="btn-view">👁️ View Full Details</a>
          </div>
          
          <div style="background: #eff6ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #1e40af; font-size: 14px;">
              <strong>💡 Note:</strong> Documents are attached to this email for your review. 
              Please verify the documents and update the seller's status in the admin panel.
            </p>
          </div>
        </div>
        
        <div class="footer">
          <p>&copy; 2024 BizABC | Admin Notification System</p>
          <p>This is an automated notification. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const getSellerApprovalEmail = (userData) => {
  const { companyName, approvalStatus } = userData;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Seller Account Approved - BizABC</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; margin: 0; padding: 0; background-color: #f4f7fb; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #10b981, #059669); padding: 40px; text-align: center; color: white; }
        .content { padding: 40px; }
        .success-badge { background: #d1fae5; color: #065f46; padding: 8px 16px; border-radius: 50px; display: inline-block; }
        .cta-button { background: #10b981; color: white; padding: 14px 32px; border-radius: 50px; text-decoration: none; display: inline-block; }
        .footer { background: #f9fafb; padding: 30px; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Welcome to BizABC Seller Network!</h2>
        </div>
        <div class="content">
          <div class="success-badge">✅ Account Approved!</div>
          <h3>Congratulations ${companyName}!</h3>
          <p>Your seller account has been verified and approved. You can now:</p>
          <ul>
            <li>List your products</li>
            <li>Connect with buyers</li>
            <li>Manage orders</li>
            <li>Access seller dashboard</li>
          </ul>
          <div style="text-align: center;">
            <a href="https://bizabc.com/seller/dashboard" class="cta-button">Go to Dashboard →</a>
          </div>
        </div>
        <div class="footer">
          <p>&copy; 2024 BizABC</p>
        </div>
      </div>
    </body>
    </html>
  `;
};