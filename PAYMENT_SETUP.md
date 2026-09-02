# PayPal Payment System Setup Guide for AvrilWriters

## Overview
This setup guide will help you integrate PayPal payments into your AvrilWriters website for selling study guides.

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A PayPal Business account
- SMTP email service (Gmail, SendGrid, etc.)

## Step 1: PayPal Setup

### Create a PayPal App
1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Sign in with your PayPal account or create one
3. Click "Apps & Credentials" in the left sidebar
4. Select "Sandbox" mode (for testing)
5. Go to the "Applications" section and create a new app
6. Copy your:
   - **Client ID** - You'll need this for the payment form
   - **Secret** - You'll need this for the server

### Test Accounts
PayPal provides sandbox test accounts:
- **Business Account**: For your store
- **Personal Account**: For testing payments

You'll find these in the "Accounts" section of the sandbox dashboard.

## Step 2: Email Configuration

You need an SMTP service to send purchase confirmation emails.

### Option A: Gmail
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Use this password in your .env file

### Option B: SendGrid
1. Create a free account at [SendGrid.com](https://sendgrid.com)
2. Generate an API key
3. Follow SendGrid's nodemailer configuration

### Option C: Other SMTP Services
Any service that provides SMTP credentials will work (Mailgun, AWS SES, etc.)

## Step 3: Installation & Configuration

### 1. Install Dependencies
```bash
cd /path/to/avrilwriters-1.0.2
npm install express paypal-rest-sdk nodemailer cors dotenv
```

### 2. Create `.env` File
Create a `.env` file in the root directory (same level as server.js):

```env
# Server
PORT=3000
NODE_ENV=development
BASE_URL=http://localhost:3000

# PayPal (Sandbox for testing, use 'live' for production)
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=YOUR_PAYPAL_CLIENT_ID_HERE
PAYPAL_CLIENT_SECRET=YOUR_PAYPAL_CLIENT_SECRET_HERE

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password-here

# Optional: SendGrid
# EMAIL_SERVICE=SendGrid
# SENDGRID_API_KEY=your_sendgrid_api_key
```

### 3. Update payment.html
Replace `YOUR_PAYPAL_CLIENT_ID` in payment.html with your actual PayPal Client ID:

```html
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_ACTUAL_CLIENT_ID&currency=USD"></script>
```

## Step 4: Test the System

### 1. Start the Server
```bash
node server.js
```

You should see:
```
AvrilWriters Payment Server running on http://localhost:3000
PayPal Mode: sandbox
```

### 2. Open Payment Page
Navigate to: `http://localhost:3000/payment.html`

### 3. Test Purchase Flow
1. Add items to cart
2. Click "Pay Now"
3. You'll be redirected to PayPal
4. Log in with your **sandbox personal account** (the buyer account)
5. Complete the payment
6. Receive confirmation email

### 4. Test Accounts
- **Buyer Email**: (from sandbox accounts)
- **Buyer Password**: (from sandbox accounts)

## Step 5: Production Deployment

### Before Going Live:
1. Switch PayPal mode to `'live'` in .env
2. Use your live PayPal App credentials
3. Update `BASE_URL` to your actual domain
4. Set `NODE_ENV=production`
5. Use a real email service (Gmail may not be suitable for production)
6. Replace in-memory storage with a real database (MongoDB, PostgreSQL, etc.)

### Deployment Options:
- **Heroku**: `git push heroku main`
- **AWS**: Deploy to EC2 or Lambda
- **DigitalOcean**: App Platform
- **Vercel/Netlify**: For frontend only (use serverless functions for backend)

## File Structure

```
avrilwriters-1.0.2/
├── payment.html              # Payment page (public)
├── js/
│   └── payment-system.js     # Client-side cart & UI logic
├── server.js                 # Backend server
├── .env                      # Configuration (create this)
├── package.json              # Dependencies (will create with npm init)
└── downloads/                # Study guide PDFs
    ├── nursing-care-plan-guide.pdf
    ├── essay-masterclass.pdf
    └── research-bundle.pdf
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/create-payment` | Create PayPal payment |
| GET | `/api/execute-payment` | Execute completed payment |
| POST | `/api/confirm-purchase` | Save purchase & send email |
| GET | `/api/download/:guideId/:token` | Download purchased guide |
| GET | `/api/purchases/:email` | Get user's purchase history |
| POST | `/api/resend-email` | Resend confirmation email |

## Security Considerations

1. **Never commit .env to git** - Add to .gitignore
2. **Use HTTPS in production** - PayPal requires it
3. **Validate tokens** on downloads - Prevent unauthorized access
4. **Rate limit API** endpoints - Prevent abuse
5. **Keep credentials secure** - Use environment variables, not hardcoded
6. **Store passwords hashed** - If you add user authentication later

## Common Issues & Troubleshooting

### Issue: "Invalid Client ID"
- Verify you're using the correct Client ID from PayPal Developer Dashboard
- Make sure you're in the right environment (Sandbox vs Live)

### Issue: "Email not sending"
- Check SMTP credentials in .env
- For Gmail: Ensure App Password is generated (not regular password)
- Check email service status at https://status.gmail.com

### Issue: "CORS errors"
- Make sure `cors` middleware is enabled in server.js
- Check that frontend and backend are on the same or whitelisted domains

### Issue: "Download link not working"
- Verify token is valid in the purchase record
- Check that PDF files exist in `/downloads/` folder
- Ensure file permissions allow reading

## Next Steps

1. **Add more study guides** - Update `STUDY_GUIDES` object in payment-system.js
2. **Integrate database** - Replace JSON file storage with MongoDB/PostgreSQL
3. **Add user accounts** - Let customers view order history
4. **Implement marketing** - Track campaigns, discount codes
5. **Analytics** - Monitor sales, popular products, conversion rates

## Support & Resources

- [PayPal Developer Docs](https://developer.paypal.com/docs/)
- [PayPal JavaScript SDK](https://developer.paypal.com/sdk/js/reference/)
- [Nodemailer Documentation](https://nodemailer.com/)
- [Express.js Guide](https://expressjs.com/)

## License
This payment system is part of AvrilWriters and is for internal use only.
