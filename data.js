// Mock de produtos - Pronto para conectar com API REST
const PRODUCTS = [
    {
        id: 1,
        nome: "Fone Bluetooth Premium",
        categoria: "Acessórios",
        preco: 189.90,
        precoOriginal: 299.90,
        desconto: 37,
        imagens: ["https://picsum.photos/400/400?random=1", "https://picsum.photos/400/400?random=2", "https://picsum.photos/400/400?random=3"],
        avaliacao: 4.8,
        totalAvaliacoes: 1250,
        estoque: 45,
        vendedor: "TechStore Brasil",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "Fone Bluetooth de alta qualidade com cancelamento de ruído ativo, bateria de até 30 horas e design ergonômico premium.",
        fichaTecnica: {
            "Tipo": "Over-ear com Bluetooth 5.0",
            "Bateria": "30 horas",
            "Cancelamento de Ruído": "Ativo ANC",
            "Cor": "Preto",
            "Peso": "250g",
            "Impedância": "32Ω"
        }
    },
    {
        id: 2,
        nome: "Smartwatch Esportivo 2024",
        categoria: "Smartwatches",
        preco: 349.90,
        precoOriginal: 599.90,
        desconto: 42,
        imagens: ["https://picsum.photos/400/400?random=4", "https://picsum.photos/400/400?random=5"],
        avaliacao: 4.6,
        totalAvaliacoes: 890,
        estoque: 30,
        vendedor: "Wearables Plus",
        vendedorAvaliacao: 4.8,
        vendedorSeguindo: false,
        descricao: "Smartwatch com tela AMOLED, monitoramento de saúde 24/7, GPS integrado e resistência à água até 50m.",
        fichaTecnica: {
            "Tela": "AMOLED 1.4 polegadas",
            "Processador": "Snapdragon Wear 4100",
            "Resistência": "5ATM (50m)",
            "Bateria": "5 dias",
            "Conexão": "4G LTE e Bluetooth",
            "Sensores": "GPS, Frequência cardíaca, Oxigênio"
        }
    },
    {
        id: 3,
        nome: "Câmera Digital Mirrorless",
        categoria: "Câmeras",
        preco: 2899.90,
        precoOriginal: 4499.90,
        desconto: 36,
        imagens: ["https://picsum.photos/400/400?random=6", "https://picsum.photos/400/400?random=7"],
        avaliacao: 4.9,
        totalAvaliacoes: 234,
        estoque: 12,
        vendedor: "Photo Pro",
        vendedorAvaliacao: 5.0,
        vendedorSeguindo: false,
        descricao: "Câmera mirrorless profissional com sensor full-frame 45MP, gravação em 8K e sistema de autofoco avançado.",
        fichaTecnica: {
            "Sensor": "Full-Frame 45MP",
            "Vídeo": "8K @ 30fps",
            "Autofoco": "693 pontos com IA",
            "ISO": "100-32000",
            "Estabilização": "Eletrônica e óptica",
            "Lentes": "Compatível com RF Mount"
        }
    },
    {
        id: 4,
        nome: "Smartphone Flagship 256GB",
        categoria: "Celulares",
        preco: 1899.90,
        precoOriginal: 2999.90,
        desconto: 37,
        imagens: ["https://picsum.photos/400/400?random=8", "https://picsum.photos/400/400?random=9"],
        avaliacao: 4.7,
        totalAvaliacoes: 5678,
        estoque: 89,
        vendedor: "Mobile Store",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "Smartphone topo de linha com tela AMOLED 6.8\", processador última geração e câmera tripla de 108MP.",
        fichaTecnica: {
            "Tela": "AMOLED 6.8 polegadas 120Hz",
            "Processador": "Snapdragon 8 Gen 2",
            "RAM": "12GB",
            "Armazenamento": "256GB",
            "Câmera": "108MP + 50MP + 12MP",
            "Bateria": "5000mAh com carregamento 65W"
        }
    },
    {
        id: 5,
        nome: "Monitor Gaming 27\" 4K",
        categoria: "Computadores",
        preco: 1299.90,
        precoOriginal: 1999.90,
        desconto: 35,
        imagens: ["https://picsum.photos/400/400?random=10", "https://picsum.photos/400/400?random=11"],
        avaliacao: 4.8,
        totalAvaliacoes: 456,
        estoque: 20,
        vendedor: "Gamer Zone",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "Monitor 4K com taxa de atualização 144Hz, tempo de resposta 1ms e painel IPS para cores precisas.",
        fichaTecnica: {
            "Resolução": "4K (3840x2160)",
            "Tamanho": "27 polegadas",
            "Taxa Atualização": "144Hz",
            "Tempo Resposta": "1ms",
            "Painel": "IPS",
            "Conectividade": "HDMI 2.1 + DisplayPort 1.4"
        }
    },
    {
        id: 6,
        nome: "Console Gaming Next-Gen",
        categoria: "Games",
        preco: 3499.90,
        precoOriginal: 4999.90,
        desconto: 30,
        imagens: ["https://picsum.photos/400/400?random=12", "https://picsum.photos/400/400?random=13"],
        avaliacao: 4.9,
        totalAvaliacoes: 2345,
        estoque: 25,
        vendedor: "Gaming Plus",
        vendedorAvaliacao: 4.8,
        vendedorSeguindo: false,
        descricao: "Console de última geração com 1TB de armazenamento, suporte a 8K e catálogo de jogos exclusivos.",
        fichaTecnica: {
            "Armazenamento": "1TB SSD",
            "Resolução": "Até 8K",
            "Taxa Atualização": "120fps",
            "Conectividade": "WiFi 6 + Bluetooth",
            "Controladores": "2 inclusos",
            "Acessórios": "Cabo HDMI 2.1"
        }
    },
    {
        id: 7,
        nome: "TV 4K 65 polegadas",
        categoria: "TVs",
        preco: 1899.90,
        precoOriginal: 3299.90,
        desconto: 42,
        imagens: ["https://picsum.photos/400/400?random=14", "https://picsum.photos/400/400?random=15"],
        avaliacao: 4.7,
        totalAvaliacoes: 1123,
        estoque: 18,
        vendedor: "Home Tech",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "TV 4K com painel QLED, taxa de atualização 120Hz, smart TV com streaming integrado e suporte a Dolby Atmos.",
        fichaTecnica: {
            "Tamanho": "65 polegadas",
            "Resolução": "4K (3840x2160)",
            "Painel": "QLED",
            "Taxa Atualização": "120Hz",
            "Som": "Dolby Atmos",
            "Smart TV": "Sistema operacional integrado"
        }
    },
    {
        id: 8,
        nome: "Caixa de Som Bluetooth Portátil",
        categoria: "Acessórios",
        preco: 89.90,
        precoOriginal: 179.90,
        desconto: 50,
        imagens: ["https://picsum.photos/400/400?random=16", "https://picsum.photos/400/400?random=17"],
        avaliacao: 4.6,
        totalAvaliacoes: 3456,
        estoque: 120,
        vendedor: "Sound Store",
        vendedorAvaliacao: 4.8,
        vendedorSeguindo: false,
        descricao: "Caixa de som portátil com Bluetooth 5.0, à prova d'água IPX7 e bateria de 12 horas.",
        fichaTecnica: {
            "Potência": "20W",
            "Bluetooth": "5.0",
            "Resistência": "IPX7 à prova d'água",
            "Bateria": "12 horas",
            "Peso": "420g",
            "Cores": "Preto, Azul, Vermelho"
        }
    },
    {
        id: 9,
        nome: "Power Bank 30000mAh",
        categoria: "Acessórios",
        preco: 129.90,
        precoOriginal: 199.90,
        desconto: 35,
        imagens: ["https://picsum.photos/400/400?random=18", "https://picsum.photos/400/400?random=19"],
        avaliacao: 4.5,
        totalAvaliacoes: 2890,
        estoque: 200,
        vendedor: "PowerTech",
        vendedorAvaliacao: 4.7,
        vendedorSeguindo: false,
        descricao: "Power bank de alta capacidade com carregamento rápido 65W, suporte a 3 dispositivos simultâneos.",
        fichaTecnica: {
            "Capacidade": "30000mAh",
            "Carregamento": "65W",
            "Portas": "2 USB-C + 1 USB-A",
            "Tela": "Display LED",
            "Peso": "650g",
            "Tempo Carregamento": "2.5 horas"
        }
    },
    {
        id: 10,
        nome: "Controle Sem Fio Gaming",
        categoria: "Games",
        preco: 199.90,
        precoOriginal: 349.90,
        desconto: 43,
        imagens: ["https://picsum.photos/400/400?random=20", "https://picsum.photos/400/400?random=21"],
        avaliacao: 4.8,
        totalAvaliacoes: 1567,
        estoque: 89,
        vendedor: "Game Masters",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "Controle gaming wireless com retroiluminação RGB, vibrações personalizáveis e compatível com múltiplas plataformas.",
        fichaTecnica: {
            "Conexão": "Wireless 2.4GHz + Bluetooth",
            "Bateria": "20 horas",
            "Retroiluminação": "RGB customizável",
            "Compatibilidade": "PC, Console, Mobile",
            "Vibrações": "Duplas 3D",
            "Peso": "180g"
        }
    },
    {
        id: 11,
        nome: "Teclado Mecânico RGB",
        categoria: "Computadores",
        preco: 349.90,
        precoOriginal: 599.90,
        desconto: 42,
        imagens: ["https://picsum.photos/400/400?random=22", "https://picsum.photos/400/400?random=23"],
        avaliacao: 4.9,
        totalAvaliacoes: 876,
        estoque: 45,
        vendedor: "Tech Gaming",
        vendedorAvaliacao: 4.9,
        vendedorSeguindo: false,
        descricao: "Teclado mecânico 87 teclas com switches hotswap, RGB 16.8 milhões de cores e software customizável.",
        fichaTecnica: {
            "Tipo": "Mecânico 87 teclas",
            "Switches": "Hotswap personalizáveis",
            "RGB": "16.8M cores",
            "Conexão": "Wireless + USB",
            "Bateria": "50 horas",
            "Material": "Alumínio anodizado"
        }
    },
    {
        id: 12,
        nome: "Mouse Gaming Profissional",
        categoria: "Computadores",
        preco: 99.90,
        precoOriginal: 199.90,
        desconto: 50,
        imagens: ["https://picsum.photos/400/400?random=24", "https://picsum.photos/400/400?random=25"],
        avaliacao: 4.7,
        totalAvaliacoes: 2234,
        estoque: 156,
        vendedor: "Periféricos Pro",
        vendedorAvaliacao: 4.8,
        vendedorSeguindo: false,
        descricao: "Mouse gaming com sensor óptico 16000 DPI, latência ultra-baixa e ergonomia profissional.",
        fichaTecnica: {
            "Sensor": "Óptico 16000 DPI",
            "Botões": "8 programáveis",
            "Conexão": "Wireless 2.4GHz",
            "Bateria": "30 horas",
            "Taxa Polling": "1000Hz",
            "Peso": "95g"
        }
    }
];

// Dados do usuário para a página de perfil
const USER_PROFILE = {
    nome: "João Silva",
    email: "joao.silva@example.com",
    avatar: "https://i.pravatar.cc/150?img=32",
    telefone: "(11) 91234-5678",
    endereco: "Av. Paulista, 1000, São Paulo - SP"
};

// Categorias
const CATEGORIAS = [
    { id: 1, nome: "Computadores", icon: "fa-laptop" },
    { id: 2, nome: "Câmeras", icon: "fa-camera" },
    { id: 3, nome: "TVs", icon: "fa-tv" },
    { id: 4, nome: "Smartwatches", icon: "fa-watch" },
    { id: 5, nome: "Games", icon: "fa-gamepad" },
    { id: 6, nome: "Celulares", icon: "fa-mobile" },
    { id: 7, nome: "Acessórios", icon: "fa-headphones" }
];

// Banners promocionais
const PROMOTIONAL_BANNERS = [
    {
        id: 1,
        title: "50% OFF em Celulares",
        subtitle: "Aproveite as melhores marcas com super desconto",
        bgColor: "#D32F2F",
        icon: "fa-mobile",
        category: "Celulares"
    },
    {
        id: 2,
        title: "Novidades B&O",
        subtitle: "Tecnologia premium em som e imagem",
        bgColor: "#1565C0",
        icon: "fa-headphones",
        category: "Acessórios"
    },
    {
        id: 3,
        title: "Beleza no Pulso",
        subtitle: "Smartwatches com estilo e funcionalidade",
        bgColor: "#2E7D32",
        icon: "fa-watch",
        category: "Smartwatches"
    }
];

// Hero banners para carrossel
const HERO_BANNERS = [
    {
        id: 1,
        title: "Leve o Gaming para Outro Nível",
        subtitle: "Monitores 4K com até 144Hz",
        price: "A partir de R$ 1.299,90",
        image: "https://picsum.photos/600/400?random=100",
        discount: "-35%"
    },
    {
        id: 2,
        title: "Tecnologia no seu Pulso",
        subtitle: "Smartwatches com 4G integrado",
        price: "A partir de R$ 349,90",
        image: "https://picsum.photos/600/400?random=101",
        discount: "-42%"
    },
    {
        id: 3,
        title: "Imagem em 4K Profissional",
        subtitle: "Câmeras mirrorless com 45MP",
        price: "A partir de R$ 2.899,90",
        image: "https://picsum.photos/600/400?random=102",
        discount: "-36%"
    }
];
