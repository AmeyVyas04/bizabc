import connectDB from "@/db/db";
import Contact from "@/models/contactus";
import { NextResponse } from "next/server";
import transporter from "@/lib/smtp";

// Professional Email Template for User (Thank You Email)
const getUserEmailTemplate = (name, email, phone, message) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank You for Contacting BizzABC</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f5f7fa;
          line-height: 1.6;
        }
        .email-container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #F59E0B 100%);
          padding: 40px 20px;
          text-align: center;
        }
        .header h1 {
          color: #ffffff;
          margin: 0;
          font-size: 32px;
          font-weight: bold;
        }
        .header p {
          color: rgba(255,255,255,0.9);
          margin: 10px 0 0;
          font-size: 16px;
        }
        .content {
          padding: 40px 30px;
        }
        .greeting-box {
          background: linear-gradient(135deg, #EFF6FF 0%, #FEF3C7 100%);
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 30px;
          border-left: 4px solid #F59E0B;
        }
        .greeting-box h2 {
          color: #1F2937;
          font-size: 22px;
          margin: 0 0 12px 0;
        }
        .greeting-box p {
          color: #4B5563;
          margin: 0;
          font-size: 15px;
        }
        .message-summary {
          background-color: #F9FAFB;
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 30px;
          border: 1px solid #E5E7EB;
        }
        .message-summary h3 {
          color: #1F2937;
          font-size: 18px;
          margin: 0 0 20px 0;
          border-bottom: 2px solid #F59E0B;
          display: inline-block;
          padding-bottom: 5px;
        }
        .info-row {
          margin: 15px 0;
          display: flex;
          align-items: flex-start;
        }
        .info-label {
          font-weight: 600;
          color: #2563EB;
          min-width: 80px;
          font-size: 14px;
        }
        .info-value {
          color: #374151;
          font-size: 14px;
          flex: 1;
        }
        .message-box {
          background-color: #FEF3C7;
          border-radius: 10px;
          padding: 15px;
          margin-top: 15px;
          border-left: 3px solid #F59E0B;
        }
        .message-box p {
          color: #78350F;
          margin: 0;
          line-height: 1.6;
          font-size: 14px;
        }
        .next-steps {
          background-color: #EFF6FF;
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 30px;
        }
        .next-steps h3 {
          color: #1E40AF;
          font-size: 18px;
          margin: 0 0 15px 0;
        }
        .next-steps ul {
          margin: 0;
          padding-left: 20px;
        }
        .next-steps li {
          color: #1F2937;
          margin: 10px 0;
          font-size: 14px;
        }
        .next-steps li::marker {
          color: #F59E0B;
        }
        .button {
          display: inline-block;
          padding: 12px 30px;
          background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          margin-top: 10px;
          transition: transform 0.2s;
        }
        .button:hover {
          transform: translateY(-2px);
        }
        .footer {
          background-color: #F9FAFB;
          padding: 25px;
          text-align: center;
          border-top: 1px solid #E5E7EB;
        }
        .footer p {
          color: #6B7280;
          margin: 5px 0;
          font-size: 12px;
        }
        .social-links {
          margin-top: 15px;
        }
        .social-links a {
          color: #6B7280;
          text-decoration: none;
          margin: 0 10px;
          font-size: 12px;
        }
        @media (max-width: 600px) {
          .content {
            padding: 25px 20px;
          }
          .info-row {
            flex-direction: column;
          }
          .info-label {
            margin-bottom: 5px;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <h1>BizzABC</h1>
          <p>Connecting Businesses, Creating Opportunities</p>
        </div>
        
        <div class="content">
          <div class="greeting-box">
            <h2>Namaste ${name}! 🙏</h2>
            <p>Thank you for reaching out to BizzABC. We've received your inquiry and our business support team will get back to you within 24 hours.</p>
          </div>
          
          <div class="message-summary">
            <h3>Your Message Summary</h3>
            <div class="info-row">
              <div class="info-label">Name:</div>
              <div class="info-value">${name}</div>
            </div>
            <div class="info-row">
              <div class="info-label">Email:</div>
              <div class="info-value">${email}</div>
            </div>
            <div class="info-row">
              <div class="info-label">Phone:</div>
              <div class="info-value">${phone}</div>
            </div>
            <div class="message-box">
              <p><strong>Your Message:</strong><br>${message.replace(/\n/g, '<br>')}</p>
            </div>
          </div>
          
          <div class="next-steps">
            <h3>📋 What Happens Next?</h3>
            <ul>
              <li>✓ Our team will review your inquiry within 24 hours</li>
              <li>✓ We'll connect with you via email or WhatsApp</li>
              <li>✓ Schedule a personalized demo of BizzABC platform</li>
              <li>✓ Get access to 50,000+ verified sellers and buyers</li>
            </ul>
            <div style="text-align: center; margin-top: 20px;">
              <a href="https://bizzabc.com" class="button">Explore BizzABC</a>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>Need immediate assistance? Contact us on WhatsApp: <strong style="color: #F59E0B;">+91 98765 43210</strong></p>
          <p>© 2024 BizzABC. All rights reserved.</p>
          <div class="social-links">
            <a href="#">Facebook</a> | <a href="#">Twitter</a> | <a href="#">LinkedIn</a> | <a href="#">Instagram</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Professional Email Template for Admin (Alert Notification)
const getAdminEmailTemplate = (name, email, phone, message, submittedAt) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Contact Form Submission - BizzABC</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f5f7fa;
          line-height: 1.6;
        }
        .email-container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #DC2626 0%, #7C3AED 100%);
          padding: 30px 20px;
          text-align: center;
        }
        .header h1 {
          color: #ffffff;
          margin: 0;
          font-size: 28px;
        }
        .header p {
          color: rgba(255,255,255,0.9);
          margin: 10px 0 0;
          font-size: 14px;
        }
        .content {
          padding: 30px;
        }
        .alert-badge {
          background-color: #FEF2F2;
          border-radius: 10px;
          padding: 15px;
          margin-bottom: 25px;
          border-left: 4px solid #DC2626;
        }
        .alert-badge p {
          margin: 0;
          color: #991B1B;
          font-weight: 500;
        }
        .timestamp {
          font-size: 13px;
          color: #6B7280;
          margin-top: 5px;
        }
        .user-info {
          background-color: #F9FAFB;
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 25px;
          border: 1px solid #E5E7EB;
        }
        .user-info h3 {
          color: #1F2937;
          font-size: 18px;
          margin: 0 0 20px 0;
          border-bottom: 2px solid #F59E0B;
          display: inline-block;
          padding-bottom: 5px;
        }
        .info-card {
          margin-top: 20px;
        }
        .info-item {
          padding: 10px 0;
          border-bottom: 1px solid #E5E7EB;
          display: flex;
          align-items: center;
        }
        .info-icon {
          font-size: 20px;
          margin-right: 12px;
          width: 30px;
        }
        .info-label {
          font-weight: 600;
          color: #374151;
          width: 80px;
        }
        .info-value {
          color: #1F2937;
          flex: 1;
        }
        .info-value a {
          color: #2563EB;
          text-decoration: none;
        }
        .message-section {
          background-color: #FEF3C7;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 25px;
        }
        .message-section h4 {
          color: #92400E;
          margin: 0 0 12px 0;
          font-size: 16px;
        }
        .message-content {
          background-color: #FFFFFF;
          padding: 15px;
          border-radius: 8px;
          color: #78350F;
          line-height: 1.6;
          white-space: pre-wrap;
          border-left: 3px solid #F59E0B;
        }
        .action-buttons {
          background-color: #F3F4F6;
          border-radius: 12px;
          padding: 20px;
        }
        .action-buttons h4 {
          margin: 0 0 15px 0;
          color: #374151;
          font-size: 16px;
        }
        .button-group {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .btn-email {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background-color: #2563EB;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
        }
        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background-color: #25D366;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
        }
        .btn-call {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          background-color: #6B7280;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
        }
        .footer {
          background-color: #F9FAFB;
          padding: 20px;
          text-align: center;
          border-top: 1px solid #E5E7EB;
          font-size: 12px;
          color: #6B7280;
        }
        @media (max-width: 600px) {
          .content {
            padding: 20px;
          }
          .info-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .info-label {
            margin-bottom: 5px;
          }
          .button-group {
            flex-direction: column;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <h1>🔔 New Contact Form Submission</h1>
          <p>BizzABC - New Business Inquiry Alert</p>
        </div>
        
        <div class="content">
          <div class="alert-badge">
            <p>⚠️ ACTION REQUIRED - New inquiry received</p>
            <div class="timestamp">Received at: ${new Date(submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</div>
          </div>
          
          <div class="user-info">
            <h3>📋 User Information</h3>
            <div class="info-card">
              <div class="info-item">
                <div class="info-icon">👤</div>
                <div class="info-label">Name:</div>
                <div class="info-value"><strong>${name}</strong></div>
              </div>
              <div class="info-item">
                <div class="info-icon">📧</div>
                <div class="info-label">Email:</div>
                <div class="info-value"><a href="mailto:${email}">${email}</a></div>
              </div>
              <div class="info-item">
                <div class="info-icon">📱</div>
                <div class="info-label">Phone:</div>
                <div class="info-value"><a href="tel:${phone}">${phone}</a></div>
              </div>
            </div>
          </div>
          
          <div class="message-section">
            <h4>💬 Message from User:</h4>
            <div class="message-content">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div class="action-buttons">
            <h4>⚡ Quick Actions:</h4>
            <div class="button-group">
              <a href="mailto:${email}?subject=Response to your BizzABC inquiry - ${name}&body=Hello ${name},%0D%0A%0D%0AThank you for contacting BizzABC. We have received your inquiry and will get back to you shortly.%0D%0A%0D%0ABest regards,%0D%0ABizzABC Support Team" class="btn-email">
                📧 Reply via Email
              </a>
              <a href="https://wa.me/${phone.replace(/\D/g, '')}?text=Hello ${name},%0AThank you for contacting BizzABC! I'm following up on your inquiry. How can I help you today?" class="btn-whatsapp">
                💬 WhatsApp
              </a>
              <a href="tel:${phone}" class="btn-call">
                📞 Call Now
              </a>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>This is an automated notification from BizzABC Contact Form System</p>
          <p>Please respond to this inquiry within 24 hours for best customer experience</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const POST = async (req) => {
  try {
    await connectDB();

    const { name, email, phone, message } = await req.json();
    
    if (!name || !email || !phone || !message) {
      return NextResponse.json({
        message: "Please fill all the fields",
        success: false,
        error: 400
      });
    }

    // Save to database
    const newContact = new Contact({
      name,
      email,
      phone,
      message
    });
    await newContact.save();

    // Send thank you email to the user
    try {
      const userMailOptions = {
        from: process.env.ADMIN_EMAILS, // Just the email address, no display name
        to: email,
        subject: "Thank you for contacting BizzABC! 🙏",
        html: getUserEmailTemplate(name, email, phone, message),
      };
      
      await transporter.sendMail(userMailOptions);
      console.log("User email sent successfully to:", email);
    } catch (emailError) {
      console.error("Error sending user email:", emailError.message);
      // Don't fail the request if email fails, just log it
    }

    // Send notification to admin
    try {
      const adminEmails = process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(',') : ['admin@bizzabc.com'];
      
      const adminMailOptions = {
        from: process.env.ADMIN_EMAILS, // Just the email address, no display name
        to: adminEmails,
        subject: `🔔 New Contact Form Submission from ${name} - BizzABC`,
        html: getAdminEmailTemplate(name, email, phone, message, new Date().toISOString()),
      };
      
      await transporter.sendMail(adminMailOptions);
      console.log("Admin notification email sent successfully to:", adminEmails);
    } catch (emailError) {
      console.error("Error sending admin email:", emailError.message);
      // Don't fail the request if email fails, just log it
    }

    return NextResponse.json({
      message: "Contact us submitted successfully",
      success: true,
      status: 200
    });
    
  } catch (error) {
    console.log("Error in contact us route", error);
    return NextResponse.json({
      message: "Error in contact us route please try again later",
      success: false,
      status: 500
    });
  }
};