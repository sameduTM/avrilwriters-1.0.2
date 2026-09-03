/**
 * AvrilWriters Payment Backend Server
 * Node.js/Express server for handling PayPal payments, email confirmations, and downloads
 * 
 * SETUP INSTRUCTIONS:
 * 1. npm install express paypal-rest-sdk nodemailer cors dotenv
 * 2. Create a .env file with your PayPal and email credentials
 * 3. Run: node server.js
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const paypal = require('paypal-rest-sdk');
const fs = require('fs');
const path = require('path');
const nunjucks = require('nunjucks');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'templates')));
app.use('/blog', express.static(path.join(__dirname, 'templates', 'blog')));
app.use('/js', express.static(path.join(__dirname, 'templates', 'js')));
app.use('/images', express.static(path.join(__dirname, 'images')));

// view template engine
app.set('view engine', 'nunjucks')
nunjucks.configure('templates', {
    autoescape: true,
    express: app
});

// Configure PayPal
paypal.configure({
    mode: process.env.PAYPAL_MODE || 'sandbox', // sandbox or live
    client_id: process.env.PAYPAL_CLIENT_ID,
    client_secret: process.env.PAYPAL_CLIENT_SECRET
});

// Configure Email Service
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.zoho.com',
    port: Number(process.env.EMAIL_PORT) || 465,
    secure: process.env.EMAIL_SECURE === 'true' || true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Database file (replace with real database in production)
const PURCHASES_FILE = path.join(__dirname, 'data', 'purchases.json');
const ensureDataDir = () => {
    const dir = path.join(__dirname, 'data');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};
ensureDataDir();

// In-memory purchases (replace with real database)
let purchases = [];
function loadPurchases() {
    if (fs.existsSync(PURCHASES_FILE)) {
        purchases = JSON.parse(fs.readFileSync(PURCHASES_FILE, 'utf-8'));
    }
}
function savePurchases() {
    fs.writeFileSync(PURCHASES_FILE, JSON.stringify(purchases, null, 2));
}

/**
 * API Routes
 */

app.get('/', (req, res) => {
    res.render('index.html');
});


app.get('/payment', (req, res) => {
    res.render('payment.html');
});


app.get('/blog/nursing-care-plan-guide', (req, res) => {
    res.render('nursing-care-plan-guide.html');
});

app.get('/blog/literature-review-guide', (req, res) => {
    res.render('literature-review-guide.html');
});

// GET: Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});


// POST: Create PayPal payment (if not using SDK buttons)
app.post('/api/create-payment', (req, res) => {
    const { items, total } = req.body;

    const payment = {
        intent: 'sale',
        payer: { payment_method: 'paypal' },
        transactions: [{
            amount: {
                currency: 'USD',
                total: total.toFixed(2),
                details: {
                    subtotal: total.toFixed(2)
                }
            },
            description: 'AvrilWriters Study Guides Purchase',
            item_list: {
                items: items.map(item => ({
                    name: item.name,
                    sku: item.id,
                    price: item.price.toFixed(2),
                    quantity: item.quantity,
                    currency: 'USD'
                }))
            }
        }],
        redirect_urls: {
            return_url: `${process.env.BASE_URL || 'http://localhost:3000'}/api/execute-payment`,
            cancel_url: `${process.env.BASE_URL || 'http://localhost:3000'}/payment.html`
        }
    };

    paypal.payment.create(payment, (error, payment) => {
        if (error) {
            console.error('PayPal error:', error);
            res.status(500).json({ error: error.message });
        } else {
            const links = payment.links.find(link => link.rel === 'approval_url');
            res.json({ redirectUrl: links.href });
        }
    });
});

// GET: Execute PayPal payment
app.get('/api/execute-payment', (req, res) => {
    const { paymentId, PayerID } = req.query;

    paypal.payment.execute(paymentId, { payer_id: PayerID }, (error, payment) => {
        if (error) {
            console.error('PayPal execution error:', error);
            res.status(500).json({ error: error.message });
        } else {
            // Save purchase record
            savePurchaseRecord(payment);
            res.redirect('/payment-success.html?orderId=' + payment.id);
        }
    });
});

// POST: Save purchase and send confirmation email
app.post('/api/confirm-purchase', async (req, res) => {
    try {
        const { orderId, customerEmail, items, downloadLinks } = req.body;

        // Save purchase record
        const purchase = {
            orderId,
            customerEmail,
            items,
            downloadLinks,
            timestamp: new Date(),
            status: 'completed',
            downloadTokens: generateDownloadTokens(items)
        };

        purchases.push(purchase);
        savePurchases();

        // Send confirmation email
        await sendConfirmationEmail(customerEmail, purchase);

        res.json({ success: true, purchase });
    } catch (error) {
        console.error('Error confirming purchase:', error);
        res.status(500).json({ error: error.message });
    }
});

// GET: Download study guide
app.get('/api/download/:guideId/:token', (req, res) => {
    try {
        const { guideId, token } = req.params;

        // Verify token
        const purchase = purchases.find(p => 
            p.downloadTokens && 
            p.downloadTokens[guideId] === token
        );

        if (!purchase) {
            return res.status(401).json({ error: 'Invalid download token' });
        }

        // Serve file
        const fileMap = {
            'nursing-care-plan': './downloads/nursing-care-plan-guide.pdf',
            'essay-masterclass': './downloads/essay-masterclass.pdf',
            'research-bundle': './downloads/research-bundle.pdf'
        };

        const filePath = fileMap[guideId];
        if (!filePath || !fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File not found' });
        }

        res.download(filePath);
    } catch (error) {
        console.error('Download error:', error);
        res.status(500).json({ error: error.message });
    }
});

// GET: Check purchase history
app.get('/api/purchases/:email', (req, res) => {
    try {
        const { email } = req.params;
        const userPurchases = purchases.filter(p => 
            p.customerEmail.toLowerCase() === email.toLowerCase()
        );

        res.json({ purchases: userPurchases });
    } catch (error) {
        console.error('Error fetching purchases:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST: Resend confirmation email
app.post('/api/resend-email', async (req, res) => {
    try {
        const { orderId, email } = req.body;

        const purchase = purchases.find(p => p.orderId === orderId && p.customerEmail === email);
        if (!purchase) {
            return res.status(404).json({ error: 'Purchase not found' });
        }

        await sendConfirmationEmail(email, purchase);
        res.json({ success: true });
    } catch (error) {
        console.error('Error resending email:', error);
        res.status(500).json({ error: error.message });
    }
});

/**
 * Helper Functions
 */

function savePurchaseRecord(payment) {
    const transaction = payment.transactions[0];
    const purchase = {
        orderId: payment.id,
        payerId: payment.payer.payer_info.email,
        amount: transaction.amount.total,
        status: payment.state,
        timestamp: new Date(),
        paymentDetails: payment
    };

    purchases.push(purchase);
    savePurchases();
}

function generateDownloadTokens(items) {
    const tokens = {};
    items.forEach(item => {
        tokens[item.id] = generateToken();
    });
    return tokens;
}

function generateToken() {
    return require('crypto').randomBytes(32).toString('hex');
}

async function sendConfirmationEmail(email, purchase) {
    const downloadLinksHtml = purchase.downloadLinks.map(link => `
        <li><strong>${link.name}</strong>
            <a href="${link.url || (process.env.BASE_URL || 'http://localhost:3000') + '/api/download/' + link.id + '/' + purchase.downloadTokens[link.id]}" target="_blank" rel="noopener noreferrer">Download</a>
        </li>
    `).join('');

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Your AvrilWriters Purchase Confirmation & Download Links',
        html: `
            <h2>Thank you for your purchase!</h2>
            <p>Order ID: <strong>${purchase.orderId}</strong></p>
            <p>Purchase Date: ${new Date(purchase.timestamp).toLocaleDateString()}</p>
            
            <h3>Your Downloads:</h3>
            <ul>
                ${downloadLinksHtml}
            </ul>
            
            <h3>Order Details:</h3>
            <ul>
                ${purchase.items.map(item => `
                    <li>${item.name} × ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</li>
                `).join('')}
            </ul>
            
            <p><strong>Total: $${purchase.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</strong></p>
            
            <hr>
            <p>Download links are valid for 30 days from purchase.</p>
            <p>If you have any questions, please contact us at support@avrilwriters.com</p>
        `
    };

    return new Promise((resolve, reject) => {
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Email error:', error);
                reject(error);
            } else {
                console.log('Email sent:', info.response);
                resolve(info);
            }
        });
    });
}

// Start server
app.listen(PORT, () => {
    loadPurchases();
    console.log(`AvrilWriters Payment Server running on http://localhost:${PORT}`);
    console.log(`PayPal Mode: ${process.env.PAYPAL_MODE || 'sandbox'}`);
});

module.exports = app;
