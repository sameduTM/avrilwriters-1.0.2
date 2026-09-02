# AvrilWriters Payment System - Complete Documentation

## 📚 Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Files & Structure](#files--structure)
4. [Setup Instructions](#setup-instructions)
5. [Usage Guide](#usage-guide)
6. [API Reference](#api-reference)
7. [Customization](#customization)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)
10. [Support](#support)

---

## Overview

AvrilWriters Payment System is a complete e-commerce solution for selling study guides and educational materials. It includes:

✅ **Shopping Cart** - Add/remove items, manage quantities  
✅ **PayPal Integration** - Secure payment processing  
✅ **Purchase Tracking** - Store and retrieve purchase history  
✅ **Email Confirmations** - Automatic confirmation with download links  
✅ **Download Management** - Secure, token-based file downloads  
✅ **Order Dashboard** - Customers can view past orders  
✅ **Mobile Responsive** - Works on all devices  

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Customer Browser                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ payment.html │  │ my-orders.html│  │payment-sys.js│     │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────────────┬────────────────────────────────┘
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend Server (Node.js)                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Express Routes                                        │  │
│  │  • POST /api/create-payment                           │  │
│  │  • GET  /api/execute-payment                          │  │
│  │  • POST /api/confirm-purchase                         │  │
│  │  • GET  /api/download/:guideId/:token                 │  │
│  │  • GET  /api/purchases/:email                         │  │
│  │  • POST /api/resend-email                             │  │
│  └───────────────────────────────────────────────────────┘  │
└───┬────────────┬────────────────────┬──────────────┬─────────┘
    │            │                    │              │
    ▼            ▼                    ▼              ▼
┌────────┐ ┌──────────┐ ┌──────────────────┐ ┌─────────────┐
│ PayPal │ │Nodemailer│ │  File Storage    │ │  Database   │
│  API   │ │(Email)   │ │  (/downloads/)   │ │(JSON/DB)    │
└────────┘ └──────────┘ └──────────────────┘ └─────────────┘
```

---

## Files & Structure

### Frontend Files
```
avrilwriters-1.0.2/
├── payment.html              # Shopping cart & checkout page
├── payment-success.html      # Order confirmation page
├── my-orders.html            # Customer order history
├── js/
│   └── payment-system.js     # Client-side JavaScript
└── INDEX_SECTION.html        # Code to add to homepage
```

### Backend Files
```
avrilwriters-1.0.2/
├── server.js                 # Express backend server
├── package.json              # Node.js dependencies
├── .env.example              # Configuration template
└── data/
    └── purchases.json        # Purchase records (auto-created)
```

### Documentation
```
avrilwriters-1.0.2/
├── PAYMENT_SETUP.md          # Detailed setup guide
├── QUICK_REFERENCE.md        # Quick start commands
├── COMPLETE_DOCUMENTATION.md # This file
└── README.md                 # Project overview
```

### Study Guides (Create These)
```
avrilwriters-1.0.2/
└── downloads/
    ├── nursing-care-plan-guide.pdf
    ├── essay-masterclass.pdf
    └── research-bundle.pdf
```

---

## Setup Instructions

### 1. Initial Setup (5 minutes)

```bash
# Navigate to project directory
cd /Users/kenwanyama/Developer/avrilwriters-1.0.2

# Copy environment template
cp .env.example .env

# Install dependencies
npm install
```

### 2. Get PayPal Credentials

1. Visit [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Create an app or use existing one
3. Copy **Client ID** and **Secret**
4. Add to `.env`:
```env
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_client_secret
```

### 3. Configure Email Service

**Gmail Option:**
1. Enable 2FA on Gmail
2. Generate App Password at https://myaccount.google.com/apppasswords
3. Add to `.env`:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-password
```

**SendGrid Option:**
1. Create account at https://sendgrid.com
2. Generate API key
3. Add to `.env`:
```env
EMAIL_SERVICE=SendGrid
SENDGRID_API_KEY=your_api_key
```

### 4. Update Frontend

Replace `YOUR_PAYPAL_CLIENT_ID` in `payment.html`:
```html
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_ACTUAL_ID&currency=USD"></script>
```

### 5. Create Downloads Directory

```bash
mkdir -p downloads
# Add your PDF files to this directory
```

### 6. Start Server

```bash
npm start
# Or for development with auto-reload:
npm run dev
```

Visit: http://localhost:3000/payment.html

---

## Usage Guide

### For Customers

#### Making a Purchase
1. Go to `payment.html`
2. Browse available study guides
3. Click "Add to Cart"
4. Manage quantities in cart
5. Click "Pay Now"
6. Complete PayPal payment
7. Receive confirmation email with download links
8. Download your guides

#### Accessing Order History
1. Go to `my-orders.html`
2. Enter email address used for purchase
3. View all orders and download links
4. Re-download any previous purchases

### For Store Owner

#### Adding New Study Guides

**Step 1:** Add to `js/payment-system.js`
```javascript
const STUDY_GUIDES = {
    // ... existing guides
    'new-guide-id': {
        id: 'new-guide-id',
        name: 'New Guide Name',
        price: 29.99,
        description: 'Guide description',
        downloadUrl: '/downloads/new-guide.pdf',
        category: 'category'
    }
};
```

**Step 2:** Add product card to `payment.html` (in Products Section)
```html
<div class="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-green-500 transition">
    <!-- Card content -->
    <button onclick="addToCart('new-guide-id', 'New Guide Name', 29.99)">
        Add to Cart
    </button>
</div>
```

**Step 3:** Upload PDF to `downloads/` folder

#### Viewing Purchases

```javascript
// In browser console:
JSON.parse(localStorage.getItem('avrilWritersPurchases'))
```

#### Monitoring Sales

- Check `data/purchases.json` on server
- Review email service logs
- Monitor PayPal dashboard for transactions

---

## API Reference

### Endpoints

#### Health Check
```
GET /api/health
Response: { status: "OK", timestamp: "2024-01-15T10:30:00Z" }
```

#### Create Payment
```
POST /api/create-payment
Body: {
    items: [{ id, name, price, quantity }],
    total: 99.99
}
Response: { redirectUrl: "https://paypal.com/..." }
```

#### Execute Payment
```
GET /api/execute-payment?paymentId=xxx&PayerID=yyy
Response: Redirects to /payment-success.html
```

#### Confirm Purchase
```
POST /api/confirm-purchase
Body: {
    orderId: "PAY-xxx",
    customerEmail: "customer@example.com",
    items: [...],
    downloadLinks: [...]
}
Response: { success: true, purchase: {...} }
```

#### Get Purchase History
```
GET /api/purchases/customer@example.com
Response: {
    purchases: [
        {
            orderId: "PAY-xxx",
            items: [...],
            timestamp: "2024-01-15T10:30:00Z",
            status: "completed"
        }
    ]
}
```

#### Download File
```
GET /api/download/guide-id/token-hash
Response: PDF file download
```

#### Resend Email
```
POST /api/resend-email
Body: { orderId: "PAY-xxx", email: "customer@example.com" }
Response: { success: true }
```

---

## Customization

### Change Colors/Branding

Edit `payment.html`, `payment-success.html`, `my-orders.html`:

```html
<!-- Change from green to your brand color -->
<div class="bg-green-600">  <!-- Change to bg-blue-600, bg-purple-600, etc -->
```

Common color options:
- `green-600` - Default
- `blue-600` - Blue
- `purple-600` - Purple
- `indigo-600` - Indigo
- `red-600` - Red

### Change Product Prices

Edit `js/payment-system.js`:
```javascript
'guide-id': {
    price: 29.99,  // Change this
}
```

Or in `payment.html` product cards:
```html
<span class="text-3xl font-bold text-green-500">$29.99</span>  <!-- Change price -->
```

### Customize Email Template

Edit email template in `server.js` `sendConfirmationEmail()` function:

```javascript
const mailOptions = {
    subject: 'Custom Subject Line',
    html: `
        <h2>Your custom header</h2>
        <!-- Your HTML here -->
    `
};
```

### Add Discount/Coupon Codes

Add to `js/payment-system.js`:

```javascript
const COUPONS = {
    'SAVE10': { type: 'percent', value: 10 },
    'SAVE5': { type: 'fixed', value: 5.00 }
};

function applyCoupon(code) {
    const coupon = COUPONS[code.toUpperCase()];
    if (!coupon) return false;
    // Apply discount logic
}
```

---

## Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
brew install heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set PAYPAL_CLIENT_ID=xxx
heroku config:set PAYPAL_CLIENT_SECRET=xxx
heroku config:set EMAIL_USER=xxx
heroku config:set EMAIL_PASSWORD=xxx

# Deploy
git push heroku main

# Open app
heroku open
```

### Deploy to AWS

1. **EC2 Option:**
   - Launch EC2 instance
   - SSH into instance
   - Clone repository
   - Install Node.js
   - npm install && npm start

2. **Lambda Option:**
   - Use AWS Lambda with API Gateway
   - Requires serverless framework
   - Good for payment processing only

### Deploy to DigitalOcean

```bash
# Create droplet (Ubuntu)
# SSH in and run:
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
git clone your-repo
cd your-repo
npm install
npm start
```

### Enable HTTPS

**Required for PayPal in production!**

Options:
- Use Let's Encrypt (free)
- Use Cloudflare (free SSL)
- Purchase SSL certificate

---

## Troubleshooting

### Problem: "Invalid Client ID"
**Solution:** 
- Verify PayPal Client ID in `.env` is correct
- Check it's from the right PayPal app
- Ensure you're in sandbox mode for testing

### Problem: "Email not sending"
**Solution:**
- Gmail: Verify App Password generated at myaccount.google.com/apppasswords
- SendGrid: Check API key is valid
- Check email service status
- Review logs: `npm start`

### Problem: "Cannot find module"
**Solution:**
```bash
npm install
```

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Use different port
PORT=3001 npm start

# Or kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Problem: "PayPal button not appearing"
**Solution:**
- Check `paypal.js` SDK loaded in `payment.html`
- Verify Client ID is in the SDK script
- Open browser console for errors (F12)

### Problem: "Downloads not working"
**Solution:**
- Check files exist in `/downloads/` folder
- Verify file names match in code
- Check file permissions
- Test download token validation

---

## Security Checklist

- ✅ `.env` file added to `.gitignore`
- ✅ HTTPS enabled (production)
- ✅ PayPal secrets not in code
- ✅ Email passwords use app passwords
- ✅ Download tokens validated
- ✅ CORS properly configured
- ✅ Input validation on all endpoints
- ✅ No sensitive data in logs
- ✅ Rate limiting on API endpoints
- ✅ Database credentials in environment variables

---

## Performance Optimization

### For Small Scale (< 1000 customers)
- JSON file storage is fine
- Single server sufficient
- Gmail SMTP works

### For Medium Scale (1000-10000)
- Migrate to MongoDB
- Use SendGrid for email
- Add Redis caching
- Consider CDN for assets

### For Large Scale (> 10000)
- PostgreSQL or MongoDB Atlas
- API Gateway with load balancing
- Microservices architecture
- AWS S3 for file storage
- CloudFlare or AWS CloudFront CDN

---

## Monitoring & Analytics

### Key Metrics to Track
- Total revenue
- Average order value
- Conversion rate
- Popular products
- Customer acquisition cost
- Refund rate

### Tools
- Google Analytics (frontend)
- PayPal Dashboard (transactions)
- Server logs (errors)
- Email service logs (delivery)

---

## Roadmap & Future Features

### Phase 2
- [ ] User accounts with login
- [ ] Subscription/recurring billing
- [ ] Discount codes & coupons
- [ ] Analytics dashboard
- [ ] Multiple currencies

### Phase 3
- [ ] Stripe integration
- [ ] Apple Pay / Google Pay
- [ ] Affiliate program
- [ ] User reviews & ratings
- [ ] Product recommendations

### Phase 4
- [ ] Mobile app
- [ ] Instant digital delivery
- [ ] Community forum
- [ ] Live chat support
- [ ] Advanced analytics

---

## Support & Resources

### Documentation
- [PayPal Developer Docs](https://developer.paypal.com/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Nodemailer Docs](https://nodemailer.com/)
- [Tailwind CSS](https://tailwindcss.com/)

### Community
- Stack Overflow: `[paypal]`, `[express]`, `[nodejs]`
- GitHub Issues
- PayPal Developer Forum

### Contact
- Email: support@avrilwriters.com
- Documentation: See PAYMENT_SETUP.md
- Quick Start: See QUICK_REFERENCE.md

---

## License

This payment system is part of AvrilWriters and is proprietary software.

---

## Version History

**v1.0.0** (2024-01-15)
- Initial release
- PayPal integration
- Email confirmations
- Download management
- Order history dashboard

---

**Last Updated:** 2024-01-15  
**Status:** Production Ready  
**Support:** support@avrilwriters.com
