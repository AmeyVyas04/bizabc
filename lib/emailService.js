// lib/emailService.js
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail({ to, subject, html, attachments = [] }) {
  try {
    const info = await transporter.sendMail({
      from: `"BizABC" <${process.env.ADMIN_EMAILS}>`,
      to,
      subject,
      html,
      attachments,
    });
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: error.message };
  }
}

// Function to read file and create attachment
export async function createFileAttachment(filePath, originalName) {
  try {
    const fullPath = path.join(process.cwd(), 'public', filePath);
    if (fs.existsSync(fullPath)) {
      return {
        filename: originalName,
        path: fullPath,
        contentType: 'application/pdf' // Adjust based on file type
      };
    }
    return null;
  } catch (error) {
    console.error('Error creating attachment:', error);
    return null;
  }
}