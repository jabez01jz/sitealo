// Aplicação principal - Roteamento e inicialização
class App {
    constructor() {
        this.root = document.getElementById('root');
        this.setupListeners();
    }

    render() {
        let pageContent = '';

        // Renderizar página apropriada
        switch (appState.currentPage) {
            case 'home':
                pageContent = Pages.renderHome();
                break;
            case 'products':
                pageContent = Pages.renderProducts();
                break;
            case 'product-detail':
                pageContent = Pages.renderProductDetail();
                break;
            case 'cart':
                pageContent = Pages.renderCart();
                break;
            case 'profile':
                pageContent = Pages.renderProfile();
                break;
            case 'tracking':
                pageContent = Pages.renderTracking();
                break;
            case 'favorites':
                pageContent = Pages.renderFavorites();
                break;
            default:
                pageContent = Pages.renderHome();
        }

        // Renderizar HTML
        this.root.innerHTML = `
            ${Components.createHeader()}
            ${pageContent}
            ${Components.createFooter()}
        `;

        // Atualizar badge do carrinho
        const cartBadge = this.root.querySelector('#cartBadge');
        if (cartBadge) {
            cartBadge.textContent = appState.getCartCount();
        }

        // Atualizar badge de favoritos
        const favoriteBadge = this.root.querySelector('#favoriteBadge');
        if (favoriteBadge) {
            favoriteBadge.textContent = appState.favorites.length;
        }

        // Scroll ao mudar de página
        if (appState.pageChanged) {
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            appState.pageChanged = false;
        }

        // Anexar event listeners após render
        this.attachEventListeners();
    }

    setupListeners() {
        // Listener do estado global
        appState.subscribe(() => this.render());
    }

    attachEventListeners() {
        // Busca
        const searchInput = this.root.querySelector('#searchInput');

if (searchInput) {
    // Só busca quando apertar Enter — não re-renderiza enquanto digita
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            appState.searchQuery = e.target.value.toLowerCase(); // atualiza sem notificar
            appState.setPage('products'); // navega e notifica só uma vez
        }
    });
}

        // Filtro de categorias
        const categoryFilters = this.root.querySelectorAll('.category-filter');
        categoryFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                const category = filter.getAttribute('data-category');
                const isActive = filter.classList.contains('active');
                
                this.root.querySelectorAll('.category-filter').forEach(f => f.classList.remove('active'));
                
                if (!isActive) {
                    filter.classList.add('active');
                    appState.setSearchQuery('');
                    appState.setSelectedCategory(category);
                    appState.setPage('products');
                } else {
                    appState.setSelectedCategory(null);
                    appState.setPage('home');
                }
            });
        });

        // Clique no logo ShopBr
        const logoBtn = this.root.querySelector('#logoBtn');
        if (logoBtn) {
            logoBtn.addEventListener('click', () => {
                appState.setSelectedCategory(null);
                appState.setSearchQuery('');
                appState.setPage('home');
            });
        }
        
        const explorarBtn = this.root.querySelector('#explorarBtn');
        if (explorarBtn) {
        explorarBtn.addEventListener('click', () => {
        appState.searchQuery = ''; // limpa qualquer busca ativa
        appState.setSelectedCategory(null); // sem filtro de categoria
        appState.setPage('products'); // vai para a página de produtos
           });
        }

        // Clique no perfil
        const profileBtn = this.root.querySelector('#profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                appState.setPage('profile');
            });
        }

        // Botão favoritos no header
        const favoriteBtn = this.root.querySelector('#favoriteBtn');
        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', () => {
                appState.setPage('favorites');
            });
        }

        // Link de rastrear encomenda
        const trackLink = this.root.querySelector('#trackLink');
        if (trackLink) {
            trackLink.addEventListener('click', (e) => {
                e.preventDefault();
                appState.setPage('tracking');
            });
        }

        const trackLinkMobile = this.root.querySelector('#trackLinkMobile');
        if (trackLinkMobile) {
            trackLinkMobile.addEventListener('click', () => {
                appState.setPage('tracking');
            });
        }

        // Promo banners clicáveis
        const promoBanners = this.root.querySelectorAll('.promo-banner');
        promoBanners.forEach(banner => {
            banner.addEventListener('click', () => {
                const category = banner.getAttribute('data-category');
                if (category) {
                    appState.setSearchQuery('');
                    appState.setSelectedCategory(category);
                    appState.setPage('products');
                }
            });
        });

        // Banner do carrossel clicável
        const carouselSlides = this.root.querySelectorAll('.carousel-slide');
        carouselSlides.forEach(slide => {
            slide.addEventListener('click', () => {
                const category = slide.getAttribute('data-category');
                if (category) {
                    appState.setSearchQuery('');
                    appState.setSelectedCategory(category);
                    appState.setPage('products');
                }
            });
        });

        // Página de rastreamento - atualizar linha do tempo
        const trackingBtn = this.root.querySelector('#trackingBtn');
        const trackingInput = this.root.querySelector('#trackingCodeInput');
        const trackingResults = this.root.querySelector('#trackingResults');
        if (trackingBtn && trackingInput && trackingResults) {
            const updateTracking = () => {
                const code = trackingInput.value.trim();
                if (!code) {
                    trackingResults.innerHTML = '<p>Insira um código para acompanhar o andamento do seu pedido.</p>';
                    return;
                }
                const steps = Pages.generateTrackingSteps(code);
                trackingResults.innerHTML = Pages.createTrackingTimeline(steps);
            };

            trackingBtn.addEventListener('click', updateTracking);
            trackingInput.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    updateTracking();
                }
            });
        }

        // Ícone do carrinho no header
        const cartBtn = this.root.querySelector('#cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                appState.setPage('cart');
            });
        }

        // Clique em produto
        const productImages = this.root.querySelectorAll('.product-img');
        productImages.forEach(img => {
            img.addEventListener('click', () => {
                const productId = parseInt(img.getAttribute('data-product-id'));
                const product = PRODUCTS.find(p => p.id === productId);
                if (product) {
                    appState.setPage('product-detail', product);
                }
            });
        });

        // Favoritar
        const favoriteBtns = this.root.querySelectorAll('.favorite-btn');
        favoriteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const productId = parseInt(btn.getAttribute('data-product-id'));
                appState.toggleFavorite(productId);
            });
        });

        // Adicionar ao carrinho
        const addCartBtns = this.root.querySelectorAll('.add-cart-btn, .add-to-cart');
        addCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const product = PRODUCTS.find(p => p.id === productId);
                if (product) {
                    appState.addToCart(product);
                    this.showNotification('Adicionado ao carrinho!');
                }
            });
        });

        // Remover favorito na página de favoritos
        const removeFavoriteBtns = this.root.querySelectorAll('.remove-favorite');
        removeFavoriteBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                appState.removeFavorite(productId);
                this.showNotification('Produto removido dos favoritos');
            });
        });

        // Carrinho: Aumentar quantidade
        const increaseQtyBtns = this.root.querySelectorAll('.increase-qty');
        increaseQtyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const item = appState.cart.find(item => item.id === productId);
                if (item) {
                    appState.updateCartQuantity(productId, item.quantity + 1);
                }
            });
        });

        // Carrinho: Diminuir quantidade
        const decreaseQtyBtns = this.root.querySelectorAll('.decrease-qty');
        decreaseQtyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                const item = appState.cart.find(item => item.id === productId);
                if (item && item.quantity > 1) {
                    appState.updateCartQuantity(productId, item.quantity - 1);
                }
            });
        });

        // Carrinho: Remover item
        const removeBtns = this.root.querySelectorAll('.remove-btn');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.getAttribute('data-product-id'));
                appState.removeFromCart(productId);
                this.showNotification('Produto removido!');
            });
        });

        // Galeria de imagens na página de detalhes
        const thumbnails = this.root.querySelectorAll('.thumbnail');
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const mainImage = this.root.querySelector('#mainImage');
                if (mainImage) {
                    mainImage.src = thumb.getAttribute('data-image');
                }
            });
        });

        // Carousel do Hero
        this.initCarousel();

        // Countdown timer
        this.initCountdown();

        // Abas de tendências
        this.initTabs();
    }

    initCarousel() {
        const slides = this.root.querySelectorAll('.carousel-slide');
        const indicators = this.root.querySelectorAll('.carousel-indicators .indicator');
        const prevBtn = this.root.querySelector('#prevSlide');
        const nextBtn = this.root.querySelector('#nextSlide');

        // Retorna se não há slides (por exemplo, em outras páginas)
        if (slides.length === 0) return;

        let currentSlide = 0;

        const showSlide = (n) => {
            if (slides.length === 0) return;
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(ind => ind.classList.remove('active'));
            
            if (slides[n]) slides[n].classList.add('active');
            if (indicators[n]) indicators[n].classList.add('active');
        };

        const nextSlide = () => {
            if (slides.length === 0) return;
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            if (slides.length === 0) return;
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        };

        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        // Auto-play a cada 5 segundos (só se houver slides)
        if (slides.length > 0) {
            setInterval(() => {
                if (slides.length > 0) nextSlide();
            }, 5000);
        }

        // Indicadores clicáveis
        indicators.forEach((ind, index) => {
            ind.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
    }

    initCountdown() {
        const timer = this.root.querySelector('#countdownTimer');
        if (!timer) return;

        const target = parseInt(timer.getAttribute('data-target'));

        const updateTimer = () => {
            const now = new Date().getTime();
            const diff = target - now;

            if (diff > 0) {
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                const hoursEl = timer.querySelector('#hours');
                const minutesEl = timer.querySelector('#minutes');
                const secondsEl = timer.querySelector('#seconds');

                if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
                if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
                if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
            }
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    initTabs() {
        const tabBtns = this.root.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const tab = btn.getAttribute('data-tab');
                let filtered = PRODUCTS;

                switch(tab) {
                    case 'newest':
                        filtered = PRODUCTS.slice(2, 10);
                        break;
                    case 'featured':
                        filtered = PRODUCTS.filter(p => p.desconto > 35);
                        break;
                    default:
                        filtered = PRODUCTS.slice(0, 8);
                }

                const grid = this.root.querySelector('#trendsGrid');
                if (grid) {
                    grid.innerHTML = filtered.map(p => Components.createProductCard(p)).join('');
                    this.attachEventListeners();
                }
            });
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Instância global da app
let app;

// Função de render global
function render() {
    if (!app) {
        app = new App();
    }
    app.render();
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    render();
});
