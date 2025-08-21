
        // Cart functionality
        let cart = [];
        let cartCount = 0;
        
        document.addEventListener('DOMContentLoaded', function() {
            // Add to cart buttons
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const product = this.getAttribute('data-product');
                    const price = parseFloat(this.getAttribute('data-price'));
                    
                    addToCart(product, price);
                    
                    // Show notification
                    const toast = document.createElement('div');
                    toast.className = 'position-fixed bottom-0 end-0 p-3';
                    toast.innerHTML = `
                        <div class="toast show" role="alert">
                            <div class="toast-header">
                                <strong class="me-auto">Velomart</strong>
                                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                            </div>
                            <div class="toast-body">
                                ${product} added to cart!
                            </div>
                        </div>
                    `;
                    document.body.appendChild(toast);
                    
                    // Remove toast after 3 seconds
                    setTimeout(() => {
                        toast.remove();
                    }, 3000);
                });
            });
            
            // Update cart count
            updateCartCount();
            
            // Setup modal triggers
            document.querySelector('.cart-icon').addEventListener('click', function(e) {
                e.preventDefault();
                showCart();
            });
            
            // Checkout button
            document.getElementById('checkout-btn').addEventListener('click', function() {
                alert('Thank you for your purchase! Total: $' + document.getElementById('cart-total').textContent);
                cart = [];
                updateCartCount();
                document.getElementById('cart-items').innerHTML = '<p class="text-center">Your cart is empty</p>';
                document.getElementById('cart-total').textContent = '0.00';
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
                modal.hide();
            });
        });
        
        function addToCart(product, price) {
            // Check if product already in cart
            const existingItem = cart.find(item => item.product === product);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    product: product,
                    price: price,
                    quantity: 1
                });
            }
            
            cartCount++;
            updateCartCount();
        }
        
        function updateCartCount() {
            document.querySelector('.cart-count').textContent = cartCount;
        }
        
        function showCart() {
            const cartItems = document.getElementById('cart-items');
            const cartTotal = document.getElementById('cart-total');
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
                cartTotal.textContent = '0.00';
            } else {
                let total = 0;
                cartItems.innerHTML = '';
                
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="d-flex justify-content-between">
                            <div>
                                <h6>${item.product}</h6>
                                <p>$${item.price} x ${item.quantity}</p>
                            </div>
                            <div>
                                <p>$${itemTotal.toFixed(2)}</p>
                            </div>
                        </div>
                    `;
                    
                    cartItems.appendChild(cartItem);
                });
                
                cartTotal.textContent = total.toFixed(2);
            }
            
            // Show the modal
            const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
            cartModal.show();
        }
        
        // Setup login/signup modals
        document.querySelector('a[href="#login"]').addEventListener('click', function(e) {
            e.preventDefault();
            const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
            loginModal.show();
        });
        
        document.querySelector('a[href="#signup"]').addEventListener('click', function(e) {
            e.preventDefault();
            const signupModal = new bootstrap.Modal(document.getElementById('signupModal'));
            signupModal.show();
        });
