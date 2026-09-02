# AvrilWriters Payment System - Quick Reference Guide

## 🚀 Getting Started (5 Minutes)

### 1. Create `.env` File
Copy `.env.example` to `.env` and fill in:
```bash
cp .env.example .env
```

Required fields:
- `PAYPAL_CLIENT_ID` - From PayPal Developer Dashboard
- `PAYPAL_CLIENT_SECRET` - From PayPal Developer Dashboard  
- `EMAIL_USER` - Your email
- `EMAIL_PASSWORD` - Your email app password

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### 4. Open Payment Page
Visit: `http://localhost:3000/payment.html`

---

## 📋 File Guide

| File | Purpose |
|------|---------|
| `payment.html` | Payment page UI (shopping cart, checkout) |
| `payment-success.html` | Order confirmation page |
| `js/payment-system.js` | Client-side cart & payment logic |
| `server.js` | Backend server (Node.js/Express) |
| `PAYMENT_SETUP.md` | Full setup instructions |
| `.env.example` | Configuration template |
| `package.json` | Dependencies |

---

## 🛒 Adding New Study Guides

Edit `js/payment-system.js` and add to `STUDY_GUIDES` object:

```javascript
const STUDY_GUIDES = {
    'your-guide-id': {
        id: 'your-guide-id',
        name: 'Your Guide Name',
        price: 29.99,
        description: 'Brief description',
        downloadUrl: '/downloads/your-guide.pdf',
        category: 'category-name'
    }
    // ... more guides
};
```

Then add a product card to `payment.html` in the Products Section.

---

## 💳 PayPal Setup Checklist

- [ ] Create PayPal Business Account
- [ ] Go to [Developer Dashboard](https://developer.paypal.com/dashboard/)
- [ ] Create an App
- [ ] Copy Client ID
- [ ] Copy Client Secret
- [ ] Paste into `.env` file
- [ ] Set mode to 'sandbox' for testing
- [ ] Create sandbox test accounts
- [ ] Test a payment

---

## 📧 Email Setup Checklist

### Gmail:
- [ ] Enable 2-factor authentication
- [ ] Generate App Password: https://myaccount.google.com/apppasswords
- [ ] Use app password in `.env`

### SendGrid:
- [ ] Create account at sendgrid.com
- [ ] Generate API key
- [ ] Set `EMAIL_SERVICE=SendGrid` in `.env`
- [ ] Add `SENDGRID_API_KEY` to `.env`

---

## 🧪 Testing the System

### Test Purchase Flow:
1. Go to `http://localhost:3000/payment.html`
2. Add items to cart
3. Click "Pay Now"
4. Log in with sandbox **personal** account
5. Complete payment
6. Check email for confirmation

### Sandbox Test Accounts:
Find these in your PayPal Developer Sandbox dashboard:
- **Business Account** - Your store
- **Personal Account** - Your customer account

---

## 🔐 Security Best Practices

```bash
# IMPORTANT: Add to .gitignore
echo ".env" >> .gitignore
echo "node_modules/" >> .gitignore
echo "data/" >> .gitignore
```

**Never:**
- ❌ Commit `.env` file to git
- ❌ Share PayPal credentials
- ❌ Hardcode secrets in code
- ❌ Use regular passwords (use app passwords)

---

## 🐛 Troubleshooting

### "Invalid Client ID"
- Check `.env` has correct `PAYPAL_CLIENT_ID`
- Verify it's copied completely
- Make sure you're in sandbox mode

### "Email not sending"
- Check Gmail: https://myaccount.google.com/apppasswords
- Make sure App Password (not regular password) is used
- Check spam folder
- Verify `EMAIL_USER` in `.env`

### "Cannot find module 'express'"
```bash
npm install
```

### "Port already in use"
Change `PORT` in `.env` or:
```bash
PORT=3001 npm start
```

---

## 📊 Monitoring Purchases

### View Purchase History:
```javascript
// In browser console on any page:
JSON.parse(localStorage.getItem('avrilWritersPurchases'))
```

### View Cart:
```javascript
// In browser console:
JSON.parse(localStorage.getItem('avrilWritersCart'))
```

---

## 🚢 Deploying to Production

### Before Going Live:

1. **Switch to Live Mode**
   ```env
   PAYPAL_MODE=live
   PAYPAL_CLIENT_ID=your_live_client_id
   PAYPAL_CLIENT_SECRET=your_live_client_secret
   BASE_URL=https://yourdomain.com
   NODE_ENV=production
   ```

2. **Use HTTPS** (required by PayPal)
   - Get SSL certificate
   - Update BASE_URL to https://

3. **Real Database** (not JSON files)
   - Set up MongoDB, PostgreSQL, or similar
   - Update server.js to use real database

4. **Production Email**
   - Use SendGrid, AWS SES, or enterprise SMTP
   - Not recommended to use personal Gmail

5. **Deploy**
   - Heroku: `git push heroku main`
   - AWS: EC2 or Lambda
   - DigitalOcean: App Platform

---

## 📈 Next Steps

1. **Database Integration** - Replace JSON with MongoDB/PostgreSQL
2. **User Accounts** - Let customers create accounts and view order history
3. **Discount Codes** - Add coupon/promo code support
4. **Analytics** - Track sales, popular products, conversion rates
5. **Multiple Payment Methods** - Add Stripe, Apple Pay, Google Pay
6. **Subscription Model** - Recurring payments for monthly access
7. **Affiliate Program** - Let others earn commission selling guides

---

## 📞 Support

**Issue not listed?**
1. Check `PAYMENT_SETUP.md` for detailed instructions
2. Review PayPal Developer Docs: https://developer.paypal.com/docs/
3. Contact PayPal Support: https://www.paypal.com/en/selfhelp/home
4. Email: support@avrilwriters.com

---

## 📝 Important Notes

- Download links expire in 30 days
- Tokens are 1-time use (configurable)
- All payments go through PayPal's secure servers
- Customer emails are stored only for confirmations
- Complies with PCI DSS (PayPal handles cards)

---

Generated: 2024
AvrilWriters Payment System v1.0.0
