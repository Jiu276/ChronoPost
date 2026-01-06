// Blog page functionality

let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [...blogArticles];
let currentCategory = 'all';

// Sort articles by date (newest first)
blogArticles.sort((a, b) => new Date(b.date) - new Date(a.date));

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Check for category parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    if (categoryParam) {
        currentCategory = categoryParam;
        const categoryBtn = document.querySelector(`[data-category="${categoryParam}"]`);
        if (categoryBtn) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            categoryBtn.classList.add('active');
        }
    }
    
    filterArticles(currentCategory);
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Category filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            currentPage = 1;
            filterArticles(currentCategory);
        });
    });
}

// Handle search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    if (searchTerm === '') {
        filteredArticles = currentCategory === 'all' 
            ? [...blogArticles] 
            : blogArticles.filter(article => article.category === currentCategory);
    } else {
        filteredArticles = blogArticles.filter(article => {
            const matchesCategory = currentCategory === 'all' || article.category === currentCategory;
            const matchesSearch = article.title.toLowerCase().includes(searchTerm) ||
                                 article.excerpt.toLowerCase().includes(searchTerm) ||
                                 article.content.toLowerCase().includes(searchTerm);
            return matchesCategory && matchesSearch;
        });
    }
    
    currentPage = 1;
    displayArticles();
}

// Filter articles by category
function filterArticles(category) {
    if (category === 'all') {
        filteredArticles = [...blogArticles];
    } else {
        filteredArticles = blogArticles.filter(article => article.category === category);
    }
    
    // Apply search filter if active
    const searchInput = document.getElementById('searchInput');
    if (searchInput && searchInput.value) {
        handleSearch({ target: searchInput });
    } else {
        displayArticles();
    }
}

// Display articles
function displayArticles() {
    const articlesGrid = document.getElementById('articlesGrid');
    if (!articlesGrid) return;
    
    articlesGrid.innerHTML = '';
    
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const articlesToShow = filteredArticles.slice(startIndex, endIndex);
    
    if (articlesToShow.length === 0) {
        articlesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-light);">No articles found. Try adjusting your search or filter.</p>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    articlesToShow.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
    
    displayPagination();
}

// Create article card
function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.onclick = () => {
        window.location.href = `blog-detail.html?id=${article.id}`;
    };
    
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-card-image">
        <div class="article-card-content">
            <span class="article-card-category">${article.category}</span>
            <h3 class="article-card-title">${article.title}</h3>
            <p class="article-card-excerpt">${article.excerpt}</p>
            <div class="article-card-meta">
                <span class="article-card-date">
                    <i class="fas fa-calendar"></i>
                    ${formatDate(article.date)}
                </span>
            </div>
        </div>
    `;
    
    return card;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Display pagination
function displayPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}" 
                ${currentPage === 1 ? '' : `onclick="goToPage(${currentPage - 1})"`}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <button class="pagination-btn ${i === currentPage ? 'active' : ''}" 
                        onclick="goToPage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<span class="pagination-ellipsis">...</span>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <button class="pagination-btn ${currentPage === totalPages ? 'disabled' : ''}" 
                ${currentPage === totalPages ? '' : `onclick="goToPage(${currentPage + 1})"`}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Go to page
function goToPage(page) {
    currentPage = page;
    displayArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Make goToPage available globally
window.goToPage = goToPage;

