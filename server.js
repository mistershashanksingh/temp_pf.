const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Enhanced logging
console.log('🚀 Starting Contact Form Server...');
console.log('📧 Email User:', process.env.EMAIL_USER ? '✅ Configured' : '❌ Missing');
console.log('🔑 Email Pass:', process.env.EMAIL_PASS ? '✅ Configured' : '❌ Missing');
console.log('📬 Contact Email:', process.env.CONTACT_EMAIL || process.env.EMAIL_USER || '❌ Missing');

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
app.use(express.json());

// Enhanced error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Email transporter configuration
let transporter;

try {
  transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });
  
  // Verify transporter configuration
  transporter.verify((error, success) => {
    if (error) {
      console.error('❌ Email configuration error:', error.message);
      console.log('💡 Please check your .env file configuration');
    } else {
      console.log('✅ Email server is ready to send messages');
    }
  });
} catch (error) {
  console.error('❌ Failed to create email transporter:', error.message);
}

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  console.log('📨 Received contact form submission:', {
    name: req.body.name,
    email: req.body.email,
    subject: req.body.subject,
    messageLength: req.body.message?.length || 0
  });

  try {
    // Check if transporter is configured
    if (!transporter) {
      console.error('❌ Email transporter not configured');
      return res.status(500).json({
        success: false,
        message: 'Email service not configured. Please contact the administrator.'
      });
    }

    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      console.log('❌ Validation failed: Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('❌ Validation failed: Invalid email format');
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    console.log('✅ Validation passed, sending emails...');

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #2563eb; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Message</h3>
            <p style="line-height: 1.6; color: #374151;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          
          <div style="margin-top: 30px; padding: 15px; background-color: #eff6ff; border-radius: 8px;">
            <p style="margin: 0; color: #1e40af; font-size: 14px;">
              <strong>Reply to:</strong> ${email}
            </p>
          </div>
        </div>
      `,
      replyTo: email
    };

    // Auto-reply to sender
    const autoReplyOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting me!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            Thank You for Your Message!
          </h2>
          
          <p>Hi ${name},</p>
          
          <p>Thank you for reaching out through my portfolio website. I've received your message about "<strong>${subject}</strong>" and I appreciate you taking the time to contact me.</p>
          
          <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
            <h3 style="color: #0c4a6e; margin-top: 0;">What happens next?</h3>
            <ul style="color: #374151; line-height: 1.6;">
              <li>I typically respond to all inquiries within 24 hours</li>
              <li>For urgent matters, I'll prioritize my response</li>
              <li>I'll review your message carefully and provide a detailed response</li>
            </ul>
          </div>
          
          <p>In the meantime, feel free to:</p>
          <ul style="color: #374151; line-height: 1.6;">
            <li>Check out my latest projects on my portfolio</li>
            <li>Connect with me on LinkedIn or GitHub</li>
            <li>Follow my tech journey and updates</li>
          </ul>
          
          <div style="margin-top: 30px; padding: 20px; background-color: #f8fafc; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #6b7280;">
              Best regards,<br>
              <strong style="color: #2563eb;">Shashank Singh</strong><br>
              <em>DevOps & MLOps Engineer</em>
            </p>
          </div>
          
          <p style="font-size: 12px; color: #9ca3af; margin-top: 20px;">
            This is an automated response. Please do not reply to this email directly.
          </p>
        </div>
      `
    };

    // Send emails
    console.log('📤 Sending notification email...');
    const info1 = await transporter.sendMail(mailOptions);
    console.log('✅ Notification email sent:', info1.messageId);
    
    console.log('📤 Sending auto-reply email...');
    const info2 = await transporter.sendMail(autoReplyOptions);
    console.log('✅ Auto-reply email sent:', info2.messageId);

    // Log the contact (you can also save to database here)
    console.log(`✅ Contact form completed successfully from ${name} (${email}): ${subject}`);

    res.status(200).json({
      success: true,
      message: 'Message sent successfully! You should receive a confirmation email shortly.'
    });

  } catch (error) {
    console.error('❌ Contact form error:', error);
    res.status(500).json({
      success: false,
      message: `Failed to send message: ${error.message}. Please try again later.`
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('🏥 Health check requested');
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Test endpoint to verify email configuration
app.get('/api/test-email', async (req, res) => {
  try {
    if (!transporter) {
      return res.status(500).json({
        success: false,
        message: 'Email transporter not configured'
      });
    }
    
    await transporter.verify();
    res.json({
      success: true,
      message: 'Email configuration is working correctly'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Email configuration error: ${error.message}`
    });
  }
});

app.listen(PORT, () => {
  console.log(`🌟 Contact form server running on port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🧪 Test email: http://localhost:${PORT}/api/test-email`);
  console.log('📝 Ready to receive contact form submissions!');
});