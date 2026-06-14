// Componentes reutilizáveis
class Components {
    // Header
    static createHeader() {
        const cartCount = appState.getCartCount();

        return `
            <header class="header">
                <div class="header-top">
                    <div class="container header-top-row">
                        <div class="header-top-info">
                            <p>Frete grátis acima de R$ 300</p>
                            <span class="header-top-separator"></span>
                            <a href="#" id="trackLink" class="track-link">Rastrear encomenda</a>
                        </div>
                    </div>
                </div>

                <div class="header-main">
                    <div class="container header-content">
                        <button class="logo" id="logoBtn" type="button">
                            <span class="brand-mark">SB</span>
                            <span class="brand-text">ShopBR</span>
                        </button>

                        <div class="search-bar">
                            <i class="fas fa-search"></i>
                            <input type="text"
                                placeholder="O que você busca?"
                                id="searchInput"
                                class="search-input"
                                value="${appState.searchQuery || ''}">
                        </div>

                        <div class="header-actions">
                            <button class="track-button" id="trackLinkMobile">Rastrear</button>
                            <div class="header-icons">
                                <button class="icon-btn" id="favoriteBtn" title="Favoritos">
                                    <i class="far fa-heart"></i>
                                    <span class="badge" id="favoriteBadge">${appState.favorites.length}</span>
                                </button>
                                <button class="icon-btn" id="cartBtn" title="Carrinho">
                                    <i class="fas fa-shopping-cart"></i>
                                    <span class="badge" id="cartBadge">${cartCount}</span>
                                </button>
                                <button class="icon-btn" id="profileBtn" title="Perfil">
                                    <i class="fas fa-user"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <nav class="header-nav">
                    <div class="container">
                        <div class="nav-categories">
                            ${CATEGORIAS.map(cat => `
                                <button class="nav-link category-filter" data-category="${cat.nome}">
                                    ${cat.nome}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </nav>
            </header>
        `;
    }

    // Footer
    static createFooter() {
        return `
            <footer class="footer">
                <div class="container">
                    <div class="footer-content">
                        <div class="footer-section">
                            <h4>Sobre</h4>
                            <ul>
                                <li><a href="#">Sobre a ShopBr</a></li>
                                <li><a href="#">Carreiras</a></li>
                                <li><a href="#">Imprensa</a></li>
                            </ul>
                        </div>
                        <div class="footer-section">
                            <h4>Suporte</h4>
                            <ul>
                                <li><a href="#">Contato</a></li>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Devoluções</a></li>
                            </ul>
                        </div>
                        <div class="footer-section">
                            <h4>Políticas</h4>
                            <ul>
                                <li><a href="#">Privacidade</a></li>
                                <li><a href="#">Termos de uso</a></li>
                                <li><a href="#">Cookies</a></li>
                            </ul>
                        </div>
                        <div class="footer-section">
                            <h4>Redes Sociais</h4>
                            <div class="social-links">
                                <a href="#"><i class="fab fa-facebook"></i></a>
                                <a href="#"><i class="fab fa-twitter"></i></a>
                                <a href="#"><i class="fab fa-instagram"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>&copy; 2024 ShopBr. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        `;
    }

    // Product Card
    static createProductCard(product) {
        const isFavorite = appState.isFavorite(product.id);
        const discount = Math.round(((product.precoOriginal - product.preco) / product.precoOriginal) * 100);
        const vendidoPercent = Math.floor(Math.random() * 80) + 10; // 10-90%

        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.imagens[0]}" alt="${product.nome}" class="product-img" data-product-id="${product.id}">
                    ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-product-id="${product.id}">
                        <i class="fa${isFavorite ? 's' : 'r'} fa-heart"></i>
                    </button>
                    <div class="sold-bar">
                        <div class="sold-fill" style="width: ${vendidoPercent}%"></div>
                        <span class="sold-text">${vendidoPercent}% vendido</span>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.nome}</h3>
                    <div class="product-rating">
                        <div class="stars">
                            ${'★'.repeat(Math.floor(product.avaliacao))}${'☆'.repeat(5 - Math.floor(product.avaliacao))}
                        </div>
                        <span class="rating-count">${product.totalAvaliacoes}</span>
                    </div>
                    <div class="product-price">
                        <span class="original-price">R$ ${product.precoOriginal.toFixed(2)}</span>
                        <span class="current-price">R$ ${product.preco.toFixed(2)}</span>
                    </div>
                    <button class="add-cart-btn" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Adicionar
                    </button>
                </div>
            </div>
        `;
    }

    // Hero Carousel
    static createHeroCarousel() {
        return `
            <section class="hero-carousel">
                <div class="carousel-container">
                    <div class="carousel-slides" id="carouselSlides">
                        ${HERO_BANNERS.map((banner, index) => `
                            <div class="carousel-slide ${index === 0 ? 'active' : ''}" data-slide="${index}" data-category="${banner.category}">
                                <img src="${banner.image}" alt="${banner.title}" class="carousel-image">
                            </div>
                        `).join('')}
                    </div>

                    <button class="carousel-nav prev" id="prevSlide"><i class="fas fa-chevron-left"></i></button>
                    <button class="carousel-nav next" id="nextSlide"><i class="fas fa-chevron-right"></i></button>

                    <div class="carousel-indicators">
                        ${HERO_BANNERS.map((_, index) => `
                            <button class="indicator ${index === 0 ? 'active' : ''}" data-slide="${index}"></button>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    // Category Strip
    static createCategoryStrip() {
        return `
            <section class="category-strip">
                <div class="container">
                    <div class="categories-scroll">
                        ${CATEGORIAS.map(cat => `
                            <div class="category-item category-filter" data-category="${cat.nome}">
                                <div class="category-icon">
                                    <i class="fas ${cat.icon}"></i>
                                </div>
                                <p>${cat.nome}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
    }

   // Promotional Banners
static createPromotionalBanners() {
    return `
        <section class="promotional-section">
            <div class="container">
                <div class="banners-grid">
                    ${PROMOTIONAL_BANNERS.map(banner => `
                        <div class="promo-banner" data-category="${banner.category}">
                            <img src="${banner.image}" alt="Promoção">
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}
    // Countdown Timer
    static createCountdownTimer() {
        const now = new Date();
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        tomorrow.setHours(0, 0, 0, 0);

        return `
            <div class="countdown-timer" id="countdownTimer" data-target="${tomorrow.getTime()}">
                <span>Termina em:</span>
                <div class="timer-display">
                    <span class="timer-part" id="hours">00</span>:
                    <span class="timer-part" id="minutes">00</span>:
                    <span class="timer-part" id="seconds">00</span>
                </div>
            </div>
        `;
    }

    // Daily Offers Section
    static createDailyOffers() {
        const offerProducts = PRODUCTS.filter(p => p.desconto > 30).slice(0, 8);

        return `
            <section class="daily-offers">
                <div class="container">
                    <div class="section-header">
                        <h2>Ofertas de Hoje</h2>
                        ${this.createCountdownTimer()}
                    </div>
                    <div class="offers-scroll" id="offersScroll">
                        ${offerProducts.map(product => this.createProductCard(product)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    // Trends Section
    static createTrendsSection() {
        return `
            <section class="trends-section">
                <div class="container">
                    <div class="section-header">
                        <h2>Tendências da Semana</h2>
                        <div class="tabs">
                            <button class="tab-btn active" data-tab="bestsellers">Mais Vendidos</button>
                            <button class="tab-btn" data-tab="newest">Novidades</button>
                            <button class="tab-btn" data-tab="featured">Em Destaque</button>
                        </div>
                    </div>

                    <div class="products-grid" id="trendsGrid">
                        ${PRODUCTS.slice(0, 8).map(product => this.createProductCard(product)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

   static createHighlightSection() {
    const featuredProducts = PRODUCTS.slice(0, 3);

    return `
        <section class="highlight-section">
            <div class="container">
                <div class="highlight-banner">
                    <video class="highlight-video" autoplay muted loop playsinline>
                        <source src="imagens/video.mp4" type="video/mp4">
                    </video>
                    <div class="highlight-text">
                        <h2>Tecnologia que<br>Transforma</h2>
                        <p>Descobra os melhores produtos para seu estilo de vida</p>
                        <button class="btn btn-explorar" id="explorarBtn">Explorar</button>
                    </div>
                </div>
                <div class="highlight-products">
                    ${featuredProducts.map(product => this.createProductCard(product)).join('')}
                </div>
            </div>
        </section>
    `;
}

    // Bottom Banner
    static createBottomBanner() {
        return `
            <section class="bottom-banner">
                <div class="container">
                    <div class="banner-content">
                        <h2>Até 30% OFF</h2>
                        <p>Desconto imediato em produtos selecionados</p>
                        <button class="btn btn-primary">Ver mais</button>
                    </div>
                </div>
            </section>
        `;
    }

    // Cart Item
    static createCartItem(item) {
        return `
            <div class="cart-item" data-product-id="${item.id}">
                <img src="${item.imagens[0]}" alt="${item.nome}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.nome}</h4>
                    <p class="cart-item-price">R$ ${item.preco.toFixed(2)}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn decrease-qty" data-product-id="${item.id}">-</button>
                    <input type="number" value="${item.quantity}" readonly class="qty-input">
                    <button class="qty-btn increase-qty" data-product-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">R$ ${(item.preco * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" data-product-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }

    // Stars Rating
    static createStarRating(rating) {
        return `
            <div class="star-rating">
                ${[1, 2, 3, 4, 5].map(star => `
                    <span class="star ${star <= rating ? 'filled' : ''}">★</span>
                `).join('')}
            </div>
        `;
    }
}
