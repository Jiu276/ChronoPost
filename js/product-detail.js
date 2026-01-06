// Product detail page functionality

document.addEventListener('DOMContentLoaded', () => {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProduct(productId);
    } else {
        displayError();
    }
});

// Load product
function loadProduct(id) {
    const product = products.find(p => p.id === id);
    
    if (!product) {
        displayError();
        return;
    }
    
    const productDetail = document.getElementById('productDetail');
    if (!productDetail) return;
    
    const stars = generateStars(product.rating);
    
    productDetail.innerHTML = `
        <div class="product-detail-content">
            <div class="product-detail-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <span class="article-card-category">${product.category}</span>
                <h1 class="product-detail-title">${product.name}</h1>
                <div class="product-card-rating" style="margin: 1rem 0;">
                    ${stars}
                    <span style="color: var(--text-light); margin-left: 0.5rem;">${product.rating} (128 reviews)</span>
                </div>
                <div class="product-detail-price">${product.price}</div>
                <div class="product-detail-description">
                    <h3>Description</h3>
                    <p>${product.fullDescription}</p>
                </div>
                <div class="product-detail-features">
                    <h3>Key Features</h3>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Premium quality materials</li>
                        <li><i class="fas fa-check-circle"></i> 2-year warranty included</li>
                        <li><i class="fas fa-check-circle"></i> Free shipping worldwide</li>
                        <li><i class="fas fa-check-circle"></i> 30-day money-back guarantee</li>
                    </ul>
                </div>
                <div class="product-detail-actions">
                    <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Add to Cart</button>
                    <button class="btn" style="width: 100%; margin-top: 1rem; background: var(--bg-light); border: 2px solid var(--border-color);">Add to Wishlist</button>
                </div>
            </div>
        </div>
    `;
    
    // Load related products
    loadRelatedProducts(id, product.category);
}

// Load related products
function loadRelatedProducts(currentId, category) {
    const relatedProducts = products
        .filter(product => product.id !== currentId && product.category === category)
        .slice(0, 3);
    
    const relatedContainer = document.getElementById('relatedProducts');
    if (!relatedContainer) return;
    
    if (relatedProducts.length === 0) {
        // If no products in same category, show other products
        const otherProducts = products
            .filter(product => product.id !== currentId)
            .slice(0, 3);
        
        otherProducts.forEach(product => {
            const productCard = createProductCard(product);
            relatedContainer.appendChild(productCard);
        });
    } else {
        relatedProducts.forEach(product => {
            const productCard = createProductCard(product);
            relatedContainer.appendChild(productCard);
        });
    }
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stars = generateStars(product.rating);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-card-image">
        <div class="product-card-content">
            <span class="article-card-category">${product.category}</span>
            <h3 class="product-card-title">${product.name}</h3>
            <p class="product-card-description">${product.description}</p>
            <div class="product-card-rating">
                ${stars}
                <span style="color: var(--text-light); margin-left: 0.5rem;">${product.rating}</span>
            </div>
            <div class="product-card-price">${product.price}</div>
            <a href="product-detail.html?id=${product.id}" class="product-card-link">View Details</a>
        </div>
    `;
    
    return card;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Display error
function displayError() {
    const productDetail = document.getElementById('productDetail');
    if (productDetail) {
        productDetail.innerHTML = `
            <div style="text-align: center; padding: 4rem;">
                <h2>Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 2rem;">Back to Products</a>
            </div>
        `;
    }
}

