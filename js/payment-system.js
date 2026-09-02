/**
 * AvrilWriters Payment System
 * Handles shopping cart, PayPal integration, and purchase tracking
 */

// Study guides database
const STUDY_GUIDES = {
    'rn-adult-medical-surgical-2023': {
        id: 'rn-adult-medical-surgical-2023',
        name: 'RN Adult Medical-Surgical 2023',
        price: 80,
        description: 'Comprehensive RN Adult Medical-Surgical nursing guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz5a3e88486e69491aa458ffcd38d5d32e',
        category: 'nursing'
    },
    'pn-mental-health-2026': {
        id: 'pn-mental-health-2026',
        name: '2026 PN Mental Health Actual Questions',
        price: 80,
        description: 'PN Mental Health exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz5a3e88486e69491aa458ffcd38d5d32e',
        category: 'nursing'
    },
    'pn-adult-medical-surgical-volume-ii-2026': {
        id: 'pn-adult-medical-surgical-volume-ii-2026',
        name: '2026 PN Adult Medical-Surgical Volume II Actual Questions',
        price: 80,
        description: 'PN Adult Medical-Surgical Volume II exam guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz8fb0459031fb4789b2feb3e84113a0fe',
        category: 'nursing'
    },
    'pn-comprehensive-predictor-2026': {
        id: 'pn-comprehensive-predictor-2026',
        name: '2026 PN Comprehensive Predictor (VATI Exit) Actual Questions',
        price: 90,
        description: 'PN Comprehensive Predictor VATI Exit exam guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz8fb0459031fb4789b2feb3e84113a0fe',
        category: 'nursing'
    },
    'ati-vati-predictor-2026': {
        id: 'ati-vati-predictor-2026',
        name: 'ATI VATI Predictor Exam Actual Questions',
        price: 90,
        description: 'ATI VATI Predictor exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaazc2ae1d360a49466e82f075ea4351db6f',
        category: 'nursing'
    },
    'rn-fundamentals-ngn-2026': {
        id: 'rn-fundamentals-ngn-2026',
        name: 'RN Fundamentals NGN 2026 Actual Questions',
        price: 90,
        description: 'RN Fundamentals NGN exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz3f1869787e8b4e719eb852f8243f9f94',
        category: 'nursing'
    },
    'excpt-pharmacy-technician': {
        id: 'excpt-pharmacy-technician',
        name: 'ExCPT Pharmacy Technician Certification Exam Actual Questions',
        price: 80,
        description: 'ExCPT Pharmacy Technician exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz5eb01e98c0db4301b4e5d4369abce4d8',
        category: 'pharmacy'
    },
    'spans-volume-2-2026': {
        id: 'spans-volume-2-2026',
        name: 'SPANS Volume 2 Actual Questions',
        price: 80,
        description: 'SPANS Volume 2 exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaazf7c35d563ffe4eee932a13f7e394497b',
        category: 'nursing'
    },
    'spans-english-math-science-2026': {
        id: 'spans-english-math-science-2026',
        name: 'SPANS English, Math & Science 2026 Actual Questions',
        price: 80,
        description: 'SPANS English, Math & Science exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaazc6d06cbab6ce4af4aa6c52ca24a5aeb6',
        category: 'nursing'
    },
    'rn-mental-health-2026': {
        id: 'rn-mental-health-2026',
        name: 'RN Mental Health 2026 Actual Questions',
        price: 80,
        description: 'RN Mental Health exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz7e1f2d0940df4439802a504506b83831',
        category: 'nursing'
    },
    'ati-lpn-predictor-2026': {
        id: 'ati-lpn-predictor-2026',
        name: 'ATI LPN Predictor 2026 Actual Questions',
        price: 80,
        description: 'ATI LPN Predictor exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz59ad63700fa146bd8b7a92b48ab8f192',
        category: 'nursing'
    },
    'pn-adult-medical-surgical-2026': {
        id: 'pn-adult-medical-surgical-2026',
        name: '2026 PN Adult Medical-Surgical Actual Questions',
        price: 80,
        description: 'PN Adult Medical-Surgical exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz5e5424065aea4330afdb4dd5d1ad2fd7',
        category: 'nursing'
    },
    'rn-adult-medical-surgical-2026': {
        id: 'rn-adult-medical-surgical-2026',
        name: '2026 RN Adult Medical-Surgical Actual Questions',
        price: 90,
        description: 'RN Adult Medical-Surgical exam preparation guide',
        downloadUrl: 'https://workdrive.zoho.com/file/hsaaz9213db1133254ae09945a491f30bfc04',
        category: 'nursing'
    }
};

// Shopping cart state
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    renderCart();
    initializePayPal();
});

/**
 * Add item to cart
 */
function addToCart(productId, productName, price) {
    const guide = STUDY_GUIDES[productId];
    
    if (!guide) {
        alert('Product not found');
        return;
    }

    // Check if already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: 1
        });
    }

    // Save to localStorage
    saveCartToStorage();
    
    // Update UI
    renderCart();
    
    // Show notification
    showNotification(`${productName} added to cart!`);
}

/**
 * Remove item from cart
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    renderCart();
}

/**
 * Update quantity
 */
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(newQuantity));
        saveCartToStorage();
        renderCart();
    }
}

/**
 * Render cart UI
 */
function renderCart() {
    const cartContainer = document.getElementById('cartContainer');
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const cartEmpty = document.getElementById('cartEmpty');
    const continueShopping = document.getElementById('continueShopping');

    if (cart.length === 0) {
        cartEmpty.classList.remove('hidden');
        cartItems.classList.add('hidden');
        cartSummary.classList.add('hidden');
        continueShopping.classList.add('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartItems.classList.remove('hidden');
    cartSummary.classList.remove('hidden');
    continueShopping.classList.add('hidden');

    // Render cart items
    cartItems.innerHTML = cart.map(item => `
        <div class="bg-gray-800 border border-gray-700 rounded-lg p-4 flex justify-between items-center">
            <div class="flex-1">
                <h3 class="text-white font-semibold">${item.name}</h3>
                <p class="text-gray-400 text-sm">$${item.price.toFixed(2)} each</p>
            </div>
            <div class="flex items-center gap-4">
                <div class="flex items-center gap-2">
                    <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" class="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded">−</button>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity('${item.id}', this.value)" class="w-12 bg-gray-700 text-white text-center rounded px-2 py-1">
                    <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" class="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded">+</button>
                </div>
                <div class="text-white font-semibold w-20 text-right">$${(item.price * item.quantity).toFixed(2)}</div>
                <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-400 font-bold">✕</button>
            </div>
        </div>
    `).join('');

    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `$${subtotal.toFixed(2)}`;
}

/**
 * Initialize PayPal buttons
 */
function initializePayPal() {
    if (typeof paypal === 'undefined') {
        console.error('PayPal SDK not loaded. Make sure to add your Client ID to payment.html');
        return;
    }

    paypal.Buttons({
        // Set up the transaction
        createOrder: function(data, actions) {
            if (cart.length === 0) {
                alert('Please add items to your cart');
                return;
            }

            // Calculate total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            // Create order items
            const items = cart.map(item => ({
                name: item.name,
                unit_amount: {
                    currency_code: 'USD',
                    value: item.price.toFixed(2)
                },
                quantity: item.quantity.toString()
            }));

            return actions.order.create({
                purchase_units: [{
                    amount: {
                        currency_code: 'USD',
                        value: total.toFixed(2),
                        breakdown: {
                            item_total: {
                                currency_code: 'USD',
                                value: total.toFixed(2)
                            }
                        }
                    },
                    items: items
                }]
            });
        },

        // Handle successful payment
        onApprove: function(data, actions) {
            return actions.order.capture().then(function(orderData) {
                // Store transaction details
                const purchaseRecord = {
                    orderId: orderData.id,
                    timestamp: new Date().toISOString(),
                    cart: cart,
                    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                    status: 'completed'
                };

                savePurchaseRecord(purchaseRecord);

                // Generate download links
                const downloadLinks = generateDownloadLinks(cart);

                // Show success modal
                showSuccessModal(downloadLinks);

                // Clear cart
                cart = [];
                saveCartToStorage();

                // Send confirmation email
                sendConfirmationEmail(orderData, cart, downloadLinks);
            });
        },

        // Handle payment errors
        onError: function(err) {
            console.error('Payment error:', err);
            alert('An error occurred during payment. Please try again.');
        },

        // Handle user cancellation
        onCancel: function(data) {
            console.log('Payment cancelled:', data);
        }
    }).render('#paypal-buttons-container');
}

/**
 * Generate download links for purchased items
 */
function generateDownloadLinks(cartItems) {
    return cartItems.map(item => {
        const guide = STUDY_GUIDES[item.id];
        return {
            name: guide.name,
            url: guide.downloadUrl || guide.googleDriveUrl || '/payment.html',
            category: guide.category
        };
    });
}

/**
 * Show success modal
 */
function showSuccessModal(downloadLinks) {
    const modal = document.getElementById('successModal');
    const linksContainer = document.getElementById('downloadLinks');

    // Generate download links HTML
    linksContainer.innerHTML = downloadLinks.map(link => `
        <div class="mb-3">
            <p class="text-gray-300 text-sm font-semibold mb-1">${link.name}</p>
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="text-green-400 hover:text-green-300 text-sm font-medium">
                ⬇ Open Download Link
            </a>
        </div>
    `).join('');

    modal.classList.remove('hidden');

    // Log purchase for analytics
    console.log('Purchase completed:', { downloadLinks });
}

/**
 * Close success modal
 */
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('hidden');
    
    // Redirect to home or order confirmation page
    window.location.href = '/';
}

/**
 * Save cart to localStorage
 */
function saveCartToStorage() {
    localStorage.setItem('avrilWritersCart', JSON.stringify(cart));
}

/**
 * Load cart from localStorage
 */
function loadCartFromStorage() {
    const stored = localStorage.getItem('avrilWritersCart');
    if (stored) {
        try {
            cart = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading cart:', e);
            cart = [];
        }
    }
}

/**
 * Save purchase record for tracking
 */
function savePurchaseRecord(record) {
    // Save to localStorage for client-side history
    let purchases = JSON.parse(localStorage.getItem('avrilWritersPurchases') || '[]');
    purchases.push(record);
    localStorage.setItem('avrilWritersPurchases', JSON.stringify(purchases));

    // In production, send to backend:
    // fetch('/api/purchases', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(record)
    // });
}

/**
 * Send confirmation email
 */
function sendConfirmationEmail(orderData, cartItems, downloadLinks) {
    // This should be done server-side in production
    // For now, we'll create a simple email template
    
    const emailData = {
        orderId: orderData.id,
        customerEmail: orderData.payer?.email_address || 'customer@example.com',
        items: cartItems,
        downloadLinks: downloadLinks,
        timestamp: new Date().toISOString()
    };

    console.log('Email would be sent with:', emailData);

    // In production:
    // fetch('/api/send-confirmation-email', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(emailData)
    // });
}

/**
 * Show notification toast
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-40 animate-fade-in';
    notification.textContent = message;
    
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}
