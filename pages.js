// Páginas da aplicação
class Pages {
    // Página inicial
    static renderHome() {
        return `
            <main class="main-content">
                ${Components.createHeroCarousel()}
                ${Components.createPromotionalBanners()}
                ${Components.createDailyOffers()}
                ${Components.createHighlightSection()}
                ${Components.createTrendsSection()}
            </main>
        `;
    }

    // Página de listagem de produtos
    static renderProducts() {
        const filteredProducts = appState.getFilteredProducts();

        if (filteredProducts.length === 0) {
            return `
                <main class="main-content">
                    <div class="container">
                        <div class="empty-state">
                            <i class="fas fa-search"></i>
                            <h2>Nenhum produto encontrado</h2>
                            <p>Tente ajustar seus filtros ou buscar por outro termo</p>
                            <button class="btn btn-primary" onclick="appState.setPage('home'); render();">
                                Voltar à Home
                            </button>
                        </div>
                    </div>
                </main>
            `;
        }

        return `
            <main class="main-content">
                <div class="container">
                    <div class="products-header">
                        <h1>Produtos</h1>
                        <p>${filteredProducts.length} produtos encontrados</p>
                    </div>
                    <div class="products-grid">
                        ${filteredProducts.map(product => Components.createProductCard(product)).join('')}
                    </div>
                </div>
            </main>
        `;
    }

    static renderFavorites() {
        const favorites = appState.favorites.map(id => PRODUCTS.find(product => product.id === id)).filter(Boolean);

        if (favorites.length === 0) {
            return `
                <main class="main-content favorites-page">
                    <div class="container">
                        <div class="empty-state">
                            <i class="fas fa-heart"></i>
                            <h2>Você ainda não possui produtos favoritados.</h2>
                            <p>Salve seus produtos favoritos para encontrá-los facilmente depois.</p>
                            <button class="btn btn-primary" onclick="appState.setPage('home'); render();">
                                Continuar comprando
                            </button>
                        </div>
                    </div>
                </main>
            `;
        }

        return `
            <main class="main-content favorites-page">
                <div class="container">
                    <div class="page-header">
                        <div>
                            <h1>Favoritos</h1>
                            <p>${favorites.length} produto${favorites.length > 1 ? 's' : ''} favoritado${favorites.length > 1 ? 's' : ''}</p>
                        </div>
                        <button class="btn btn-outline" onclick="appState.setPage('home'); render();">
                            Voltar à loja
                        </button>
                    </div>
                    <div class="favorites-grid">
                        ${favorites.map(product => `
                            <div class="favorite-card" data-product-id="${product.id}">
                                <img src="${product.imagens[0]}" alt="${product.nome}">
                                <div class="favorite-info">
                                    <h3>${product.nome}</h3>
                                    <div class="favorite-prices">
                                        <span class="current-price">R$ ${product.preco.toFixed(2)}</span>
                                        ${product.precoOriginal > product.preco ? `<span class="original-price">R$ ${product.precoOriginal.toFixed(2)}</span>` : ''}
                                    </div>
                                    ${product.precoOriginal > product.preco ? `<span class="discount-text">${Math.round(((product.precoOriginal - product.preco) / product.precoOriginal) * 100)}% OFF</span>` : ''}
                                </div>
                                <div class="favorite-actions">
                                    <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">Adicionar ao carrinho</button>
                                    <button class="btn btn-outline remove-favorite" data-product-id="${product.id}">Remover</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </main>
        `;
    }

    // Página de detalhes do produto
    static renderProductDetail() {
        const product = appState.selectedProduct;
        if (!product) return '';

        const isFavorite = appState.isFavorite(product.id);
        const discount = Math.round(((product.precoOriginal - product.preco) / product.precoOriginal) * 100);
        const pixDiscount = (product.preco * 0.1).toFixed(2);
        const installmentPrice = (product.preco / 12).toFixed(2);

        return `
            <main class="product-detail">
                <div class="container">
                    <div class="product-detail-grid">
                        <!-- Coluna esquerda: Galeria -->
                        <div class="product-gallery">
                            <div class="main-image">
                                <img id="mainImage" src="${product.imagens[0]}" alt="${product.nome}">
                                <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-product-id="${product.id}">
                                    <i class="fa${isFavorite ? 's' : 'r'} fa-heart"></i>
                                </button>
                            </div>
                            <div class="thumbnails">
                                ${product.imagens.map((img, idx) => `
                                    <img src="${img}" alt="Thumb ${idx}" class="thumbnail" data-image="${img}">
                                `).join('')}
                            </div>
                        </div>

                        <!-- Coluna central: Informações -->
                        <div class="product-details">
                            <div class="product-header">
                                <h1>${product.nome}</h1>
                                <div class="product-meta">
                                    <div class="rating">
                                        ${Components.createStarRating(product.avaliacao)}
                                        <span class="rating-text">${product.avaliacao} (${product.totalAvaliacoes} avaliações)</span>
                                    </div>
                                </div>
                            </div>

                            <div class="product-variants">
                                <div class="variant-group">
                                    <label>Voltagem:</label>
                                    <div class="variant-options">
                                        <button class="variant-btn active">110V</button>
                                        <button class="variant-btn">220V</button>
                                    </div>
                                </div>
                            </div>

                            <div class="product-description">
                                <h3>Descrição do Produto</h3>
                                <p>${product.descricao}</p>
                            </div>

                            <div class="product-specs">
                                <h3>Ficha Técnica</h3>
                                <table class="specs-table">
                                    ${Object.entries(product.fichaTecnica).map(([key, value]) => `
                                        <tr>
                                            <td class="spec-key">${key}</td>
                                            <td class="spec-value">${value}</td>
                                        </tr>
                                    `).join('')}
                                </table>
                            </div>

                            <div class="seller-info">
                                <h3>Vendido por</h3>
                                <div class="seller-card">
                                    <div class="seller-header">
                                        <h4>${product.vendedor}</h4>
                                        <span class="seller-rating">★ ${product.vendedorAvaliacao}</span>
                                    </div>
                                    <p>Vendedor há 2 anos | +${product.estoque * 10} vendas</p>
                                    <button class="btn btn-outline">Falar com lojista</button>
                                </div>
                            </div>
                        </div>

                        <!-- Coluna direita: Sidebar de compra -->
                        <div class="product-sidebar">
                            <div class="price-section">
                                <span class="original-price">R$ ${product.precoOriginal.toFixed(2)}</span>
                                <div class="current-price">R$ ${product.preco.toFixed(2)}</div>
                                ${discount > 0 ? `<span class="discount-text">${discount}% de desconto</span>` : ''}
                            </div>

                            <div class="pix-badge">
                                <i class="fas fa-check-circle"></i>
                                <span>10% OFF no PIX</span>
                            </div>

                            <div class="installment-info">
                                <p>ou <strong>12x de R$ ${installmentPrice}</strong> sem juros</p>
                                <a href="#">Ver opções de pagamento</a>
                            </div>

                            <div class="cep-section">
                                <label>Calcular frete:</label>
                                <div class="cep-input-group">
                                    <input type="text" placeholder="00000-000" class="cep-input">
                                    <button class="btn btn-secondary">Calcular</button>
                                </div>
                            </div>

                            <div class="action-buttons">
                                <button class="btn btn-primary btn-large add-to-cart" data-product-id="${product.id}">
                                    <i class="fas fa-shopping-cart"></i> Adicionar à sacola
                                </button>
                                <button class="btn btn-outline btn-large">
                                    <i class="fas fa-bolt"></i> Comprar agora
                                </button>
                            </div>

                            <div class="store-metrics">
                                <div class="metric">
                                    <i class="fas fa-check"></i>
                                    <p>Entrega no prazo</p>
                                </div>
                                <div class="metric">
                                    <i class="fas fa-headset"></i>
                                    <p>Atendimento rápido</p>
                                </div>
                                <div class="metric">
                                    <i class="fas fa-star"></i>
                                    <p>Avaliação 4.9★</p>
                                </div>
                            </div>

                            <button class="btn btn-outline btn-full" style="margin-top: 20px;">
                                <i class="far fa-heart"></i> Seguir loja
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        `;
    }

    // Página do carrinho
    static renderCart() {
        const cart = appState.cart;
        const total = appState.getCartTotal();
        const freight = total > 300 ? 0 : 29.90;
        const finalTotal = total + freight;

        if (cart.length === 0) {
            return `
                <main class="main-content">
                    <div class="container">
                        <div class="empty-cart">
                            <i class="fas fa-shopping-cart"></i>
                            <h2>Seu carrinho está vazio</h2>
                            <p>Adicione produtos para começar</p>
                            <button class="btn btn-primary" onclick="appState.setPage('home'); render();">
                                Continuar comprando
                            </button>
                        </div>
                    </div>
                </main>
            `;
        }

        return `
            <main class="main-content">
                <div class="container">
                    <h1 class="cart-title">Meu Carrinho</h1>
                    <div class="cart-layout">
                        <div class="cart-items">
                            ${cart.map(item => Components.createCartItem(item)).join('')}
                        </div>

                        <div class="cart-summary">
                            <h2>Resumo do Pedido</h2>
                            <div class="summary-row">
                                <span>Subtotal</span>
                                <span>R$ ${total.toFixed(2)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Frete</span>
                                <span>${freight === 0 ? 'Grátis' : 'R$ ' + freight.toFixed(2)}</span>
                            </div>
                            <div class="summary-row discount">
                                <span>Desconto</span>
                                <span>R$ 0,00</span>
                            </div>
                            <div class="summary-divider"></div>
                            <div class="summary-total">
                                <span>Total</span>
                                <span>R$ ${finalTotal.toFixed(2)}</span>
                            </div>

                            <button class="btn btn-primary btn-large" style="margin-top: 20px;">
                                <i class="fas fa-lock"></i> Finalizar compra
                            </button>
                            <button class="btn btn-outline btn-large" onclick="appState.setPage('home'); render();">
                                Continuar comprando
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        `;
    }

    static renderProfile() {
        const user = USER_PROFILE;
        const orders = [
            { id: 'BR003', product: 'Smartwatch Esportivo 2024', status: 'Entregue', date: '27/05/2026', location: 'São Paulo - SP' },
            { id: 'BR002', product: 'Fone Bluetooth Premium', status: 'Em trânsito', date: '29/05/2026', location: 'Campinas - SP' },
            { id: 'BR001', product: 'Controle Sem Fio Gaming', status: 'Processando', date: '30/05/2026', location: 'Centro de Distribuição' }
        ];

        return `
            <main class="main-content profile-page">
                <div class="container profile-layout">
                    <aside class="profile-sidebar">
                        <div class="user-card">
                            <img src="${user.avatar}" alt="${user.nome}" class="avatar">
                            <h2>${user.nome}</h2>
                            <p>${user.email}</p>
                        </div>
                        <nav class="profile-menu">
                            <button class="menu-item">Meus Pedidos</button>
                            <button class="menu-item">Favoritos</button>
                            <button class="menu-item">Endereços</button>
                            <button class="menu-item">Formas de Pagamento</button>
                            <button class="menu-item">Configurações</button>
                            <button class="menu-item logout">Sair</button>
                        </nav>
                    </aside>

                    <section class="profile-main">
                        <div class="profile-header">
                            <button class="btn btn-outline" onclick="appState.setPage('home'); render();">
                                <i class="fas fa-arrow-left"></i> Voltar à loja
                            </button>
                            <h1>Meu Perfil</h1>
                        </div>

                        <div class="profile-section">
                            <div class="section-title">
                                <h2>Dados pessoais</h2>
                            </div>
                            <div class="profile-form">
                                <label>Nome</label>
                                <input type="text" value="${user.nome}" />
                                <label>E-mail</label>
                                <input type="email" value="${user.email}" />
                                <label>Telefone</label>
                                <input type="text" value="${user.telefone}" />
                                <label>Endereço</label>
                                <input type="text" value="${user.endereco}" />
                            </div>
                        </div>

                        <div class="profile-section">
                            <div class="section-title">
                                <h2>Últimos pedidos</h2>
                            </div>
                            <div class="orders-list">
                                ${orders.map(order => `
                                    <div class="order-item">
                                        <div>
                                            <span class="order-code">${order.id}</span>
                                            <h3>${order.product}</h3>
                                        </div>
                                        <div>
                                            <span class="order-status ${order.status.toLowerCase().replace(' ', '-')}">${order.status}</span>
                                            <p>${order.date} · ${order.location}</p>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="profile-section">
                            <div class="section-title">
                                <h2>Configurações</h2>
                            </div>
                            <div class="settings-grid">
                                <label class="toggle-item">
                                    <span>Notificações</span>
                                    <input type="checkbox" checked>
                                    <span class="slider"></span>
                                </label>
                                <label class="toggle-item">
                                    <span>Promoções</span>
                                    <input type="checkbox" checked>
                                    <span class="slider"></span>
                                </label>
                                <label class="toggle-item">
                                    <span>Autenticação em 2 fatores</span>
                                    <input type="checkbox">
                                    <span class="slider"></span>
                                </label>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        `;
    }

    static renderTracking() {
        return `
            <main class="main-content tracking-page">
                <div class="container">
                    <div class="tracking-header">
                        <button class="btn btn-outline" onclick="appState.setPage('home'); render();">
                            <i class="fas fa-arrow-left"></i> Voltar à loja
                        </button>
                        <h1>Rastrear encomenda</h1>
                    </div>

                    <div class="tracking-panel">
                        <div class="tracking-box">
                            <h2>Digite o código do pedido</h2>
                            <p>Use BR001, BR002 ou BR003 para ver um rastreamento de exemplo.</p>
                            <div class="tracking-input-group">
                                <input id="trackingCodeInput" type="text" placeholder="Código do pedido" />
                                <button id="trackingBtn" class="btn btn-primary">Rastrear</button>
                            </div>
                        </div>
                        <div class="tracking-results" id="trackingResults">
                            <p>Insira um código para acompanhar o andamento do seu pedido.</p>
                        </div>
                    </div>
                </div>
            </main>
        `;
    }

    static createTrackingTimeline(steps) {
        return `
            <div class="tracking-timeline">
                ${steps.map((step, index) => `
                    <div class="timeline-step ${index === steps.length - 1 ? 'active' : ''}">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <span class="timeline-status">${step.status}</span>
                            <p class="timeline-meta">${step.date} • ${step.time}</p>
                            <p class="timeline-location">${step.location}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    static generateTrackingSteps(code) {
        const now = new Date();
        const baseDate = new Date(now.getTime() - 1000 * 60 * 60 * 24);
        const statuses = [
            { status: 'Recebido', location: 'Recebimento ShopBr' },
            { status: 'Nota emitida', location: 'Financeiro ShopBr' },
            { status: 'Postado', location: 'Transportadora' },
            { status: 'Em trânsito', location: 'Centro de Distribuição' },
            { status: 'Entregue', location: 'Entrega final'
            }
        ];

        let maxStep = 4;

        if (code.toUpperCase() === 'BR001') maxStep = 2;
        else if (code.toUpperCase() === 'BR002') maxStep = 3;
        else if (code.toUpperCase() === 'BR003') maxStep = 4;
        else {
            const seed = code.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
            maxStep = Math.min(4, Math.max(1, (seed + now.getDate()) % 5));
        }

        return statuses.slice(0, maxStep + 1).map((step, index) => {
            const stepTime = new Date(baseDate.getTime() + index * 1000 * 60 * 60 * 8);
            return {
                status: step.status,
                date: stepTime.toLocaleDateString('pt-BR'),
                time: stepTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
                location: step.location
            };
        });
    }
}

