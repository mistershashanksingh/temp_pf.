# Portfolio Website - Contact Form Setup Guide

## 🎯 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root directory:

```env
# Email Configuration for Contact Form
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-digit-app-password
CONTACT_EMAIL=where-you-want-to-receive-emails@gmail.com
PORT=3001
```

### 3. Gmail Setup (REQUIRED for contact form)

#### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click "Security" in the left sidebar
3. Under "Signing in to Google", click "2-Step Verification"
4. Follow the setup process

#### Step 2: Generate App Password
1. In Google Account Settings → Security
2. Under "Signing in to Google", click "App passwords"
3. Select "Mail" and "Other (custom name)"
4. Enter "Portfolio Contact Form"
5. Copy the 16-digit password (no spaces)
6. Use this password in `EMAIL_PASS` (NOT your regular Gmail password)

### 4. Run the Application
```bash
# Run both frontend and backend
npm run dev:full

# Or run separately:
# Frontend only
npm run dev

# Backend only
npm run server
```

## 🔧 Contact Form Features

### ✅ What Works:
- **Email Notifications**: You receive emails when someone submits the form
- **Auto-Reply**: Users get a confirmation email
- **Form Validation**: Checks for required fields and valid email
- **Error Handling**: Shows helpful error messages
- **Responsive Design**: Works on all devices
- **Theme Support**: Adapts to light/dark themes

### 📧 Email Templates:
- **Professional Design**: HTML emails with your branding
- **Contact Details**: Name, email, subject, and message
- **Auto-Reply**: Thank you message with next steps
- **Reply-To**: Easy to respond directly to the sender

## 🛠️ Troubleshooting

### Common Issues:

#### 1. "Network error" message
- **Solution**: Make sure both servers are running with `npm run dev:full`
- **Check**: Frontend (localhost:5173) and Backend (localhost:3001)

#### 2. "Email service not configured" error
- **Solution**: Check your `.env` file has correct Gmail credentials
- **Test**: Visit `http://localhost:3001/api/test-email` to verify setup

#### 3. "Invalid credentials" error
- **Solution**: Use App Password, not regular Gmail password
- **Check**: 2-Factor Authentication must be enabled first

#### 4. Emails not sending
- **Solution**: Check Gmail security settings
- **Allow**: Less secure app access (if using regular password)
- **Prefer**: Use App Password instead

### 🧪 Testing the Setup:

#### 1. Test Email Configuration:
```bash
curl http://localhost:3001/api/test-email
```

#### 2. Test Health Check:
```bash
curl http://localhost:3001/api/health
```

#### 3. Test Contact Form:
1. Fill out the contact form on your website
2. Check console logs in terminal
3. Check your email for notifications
4. Verify sender receives auto-reply

## 📁 File Structure

```
├── server.js              # Backend server with email handling
├── .env                   # Environment variables (create this)
├── .env.example          # Template for environment variables
├── src/
│   ├── pages/Contact.tsx # Contact form component
│   └── ...
└── package.json          # Dependencies and scripts
```

## 🚀 Deployment Notes

### For Production:
1. **Environment Variables**: Set up on your hosting platform
2. **CORS Origins**: Update allowed origins in `server.js`
3. **Email Service**: Consider using SendGrid, Mailgun, or AWS SES
4. **Security**: Use proper authentication and rate limiting

### Hosting Options:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Railway, Render, Heroku, DigitalOcean

## 📞 Support

If you encounter issues:
1. Check the console logs in terminal
2. Verify your `.env` file configuration
3. Test email setup with the test endpoint
4. Ensure both servers are running

## 🎨 Theme Sync Feature

The website now automatically syncs with your browser's theme preference:
- **First Visit**: Uses your system's dark/light mode preference
- **Manual Change**: Remembers your choice for future visits
- **System Change**: Auto-updates if you haven't manually set a preference

---

**Ready to receive contact form submissions! 🎉**