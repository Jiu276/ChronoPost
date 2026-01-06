// Blog detail page functionality

document.addEventListener('DOMContentLoaded', () => {
    // Get article ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = parseInt(urlParams.get('id'));
    
    if (articleId) {
        loadArticle(articleId);
    } else {
        displayError();
    }
});

// Load article
function loadArticle(id) {
    const article = blogArticles.find(a => a.id === id);
    
    if (!article) {
        displayError();
        return;
    }
    
    const articleDetail = document.getElementById('articleDetail');
    if (!articleDetail) return;
    
    articleDetail.innerHTML = `
        <div class="container">
            <article class="article-detail-content-wrapper">
                <div class="article-detail-header">
                    <span class="article-detail-category">${article.category}</span>
                    <h1 class="article-detail-title">${article.title}</h1>
                    <div class="article-detail-meta">
                        <span><i class="fas fa-calendar"></i> ${formatDate(article.date)}</span>
                        <span><i class="fas fa-folder"></i> ${article.category}</span>
                    </div>
                </div>
                <img src="${article.image}" alt="${article.title}" class="article-detail-image">
                <div class="article-detail-content">
                    ${article.content}
                </div>
            </article>
        </div>
    `;
    
    // Load related articles
    loadRelatedArticles(id, article.category);
}

// Load related articles
function loadRelatedArticles(currentId, category) {
    const relatedArticles = blogArticles
        .filter(article => article.id !== currentId && article.category === category)
        .slice(0, 3);
    
    const relatedContainer = document.getElementById('relatedArticles');
    if (!relatedContainer) return;
    
    if (relatedArticles.length === 0) {
        // If no articles in same category, show latest articles
        const latestArticles = blogArticles
            .filter(article => article.id !== currentId)
            .slice(0, 3);
        
        latestArticles.forEach(article => {
            const articleCard = createArticleCard(article);
            relatedContainer.appendChild(articleCard);
        });
    } else {
        relatedArticles.forEach(article => {
            const articleCard = createArticleCard(article);
            relatedContainer.appendChild(articleCard);
        });
    }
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

// Display error
function displayError() {
    const articleDetail = document.getElementById('articleDetail');
    if (articleDetail) {
        articleDetail.innerHTML = `
            <div class="container">
                <div style="text-align: center; padding: 4rem;">
                    <h2>Article Not Found</h2>
                    <p>The article you're looking for doesn't exist.</p>
                    <a href="blog.html" class="btn btn-primary" style="margin-top: 2rem;">Back to Blog</a>
                </div>
            </div>
        `;
    }
}

