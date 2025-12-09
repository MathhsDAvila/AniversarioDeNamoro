 (function() {
        // Verificar se tem acesso na sessão atual
        const hasAccess = sessionStorage.getItem('accessGranted') === 'true';
        
        if (!hasAccess) {
            // Tentar verificar no localStorage também (para compatibilidade)
            const storedAccess = localStorage.getItem('accessGranted') === 'true';
            const accessTime = localStorage.getItem('accessTime');
            
            if (storedAccess && accessTime) {
                // Verificar se passou mais de 12 horas
                const currentTime = Date.now();
                const hoursPassed = (currentTime - parseInt(accessTime)) / (1000 * 60 * 60);
                
                if (hoursPassed <= 12) {
                    // Ainda tem acesso válido, transferir para sessionStorage
                    sessionStorage.setItem('accessGranted', 'true');
                    console.log('🔄 Acesso restaurado do localStorage');
                } else {
                    // Acesso expirado
                    localStorage.removeItem('accessGranted');
                    localStorage.removeItem('accessTime');
                    redirectToLogin();
                }
            } else {
                redirectToLogin();
            }
        }
        
        function redirectToLogin() {
            // Redirecionar para página de senha
            window.location.href = 'index.html';
        }
    })();



// Carregar componentes (header e footer) para todas as páginas
function getBasePath() {
    return window.location.pathname.includes('/pages/') ? '../' : './';
}

document.addEventListener('DOMContentLoaded', function() {
    const basePath = getBasePath();

    // Carregar header
    fetch(basePath + 'components/header.html')
        .then(response => response.ok ? response.text() : Promise.reject('Header não encontrado'))
        .then(data => {
            document.getElementById('header').innerHTML = data;
            // Re-inicializa os eventos DO MENU APÓS inserir o HTML
            initHeader();
        })
        .catch(error => {
            console.error('Erro ao carregar header:', error);
            createFallbackHeader();
        });

    // Carregar footer (mantenha o mesmo código)
    fetch(basePath + 'components/footer.html')
        .then(response => response.ok ? response.text() : Promise.reject('Footer não encontrado'))
        .then(data => {
            document.getElementById('footer').innerHTML = data;
            updateFooterStats();
        })
        .catch(error => {
            console.error('Erro ao carregar footer:', error);
            createFallbackFooter();
        });

    // Inicializar todas as funcionalidades
    iniciarContagem();
    inicializarAnimaçõesScroll();
    inicializarCarrossel();
    inicializarBotõesInterativos();
    inicializarConfetti();
    inicializarAudio();
    ajustarTamanhoFonteNumeros();

    // Animar medidor de amor
    setTimeout(() => {
        const meterFill = document.querySelector('.meter-fill');
        if (meterFill) {
            meterFill.style.width = '100%';
        }
    }, 2000);

    // Verificar se estamos na página principal para animações extras
    if (!window.location.pathname.includes('/pages/')) {
        inicializarAnimaçõesEspeciais();
    }
});

// Criar header fallback se o arquivo não existir
function createFallbackHeader() {
    const headerHTML = `
        <header>
            <div class="container header-container">
                <a href="${window.location.pathname.includes('pages') ? '../index.html' : 'index.html'}" class="logo">
                    <i class="fas fa-heart"></i> Sol & Lua
                </a>
                
                <button class="mobile-menu-btn">
                    <i class="fas fa-bars"></i>
                </button>
                
                <nav>
                    <ul class="nav-menu">
                        <li class="nav-item">
                            <a href="${window.location.pathname.includes('pages') ? '../index.html' : 'index.html'}" class="nav-link">Início</a>
                        </li>
                        <li class="nav-item">
                            <a href="${window.location.pathname.includes('pages') ? 'nossa-historia.html' : 'pages/nossa-historia.html'}" class="nav-link">Nossa História</a>
                        </li>
                        <li class="nav-item">
                            <a href="${window.location.pathname.includes('pages') ? 'momentos.html' : 'pages/momentos.html'}" class="nav-link">Momentos</a>
                        </li>
                        <li class="nav-item">
                            <a href="#mensagem" class="nav-link">Mensagem</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    `;
    document.getElementById('header').innerHTML = headerHTML;
    initHeader();
}

// Criar footer fallback se o arquivo não existir
function createFallbackFooter() {
    const footerHTML = `
        <footer>
            <div class="container">
                <div class="footer-content">
                    <div class="footer-column">
                        <h3>Sol & Lua</h3>
                        <p>Celebrando 2 anos de amor, cumplicidade e sonhos compartilhados.</p>
                        <div class="social-links">
                            <a href="#"><i class="fab fa-instagram"></i></a>
                            <a href="#"><i class="fab fa-facebook-f"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-column">
                        <h3>Nossa Jornada</h3>
                        <ul class="footer-links">
                            <li><span id="footer-dias">730</span> Dias Juntos</li>
                            <li><span id="footer-meses">24</span> Meses</li>
                            <li>1 Pedido na Praia</li>
                            <li>∞ Memórias</li>
                        </ul>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>Feito com <i class="fas fa-heart" style="color: #FF7BAC;"></i> para celebrar 2 anos de amor</p>
                </div>
            </div>
        </footer>
    `;
    document.getElementById('footer').innerHTML = footerHTML;
    updateFooterStats();
}

// Inicializar funcionalidades do header
function initHeader() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Menu mobile (hamburguer)
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Fechar menu ao clicar em um link (mobile)
    if (navLinks && navMenu) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // Destacar link ativo
    const currentPage = window.location.pathname;
    if (navLinks) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            // Verifica se o link aponta para a página atual
            if (
                href === '#' || 
                href === 'index.html' || 
                href === '../index.html'
            ) {
                if (currentPage.endsWith('index.html') || currentPage === '/' || currentPage === '') {
                    link.classList.add('active');
                }
            } else if (currentPage.includes(href.replace('../', '').replace('./', ''))) {
                link.classList.add('active');
            }
        });
    }
}

// Função para formatar números grandes
function formatarNumero(numero) {
    if (numero >= 1000) {
        return numero.toLocaleString('pt-BR');
    }
    return numero.toString();
}

// Contagem regressiva
function iniciarContagem() {
    // Data do pedido (AJUSTE PARA SUA DATA!)
    const dataPedido = new Date('2022-06-15'); // Mude para sua data
    
    function atualizarContagem() {
        const agora = new Date();
        const diferenca = agora - dataPedido;
        
        // Calcular dias, horas, minutos e segundos
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
        
        // Totais
        const horasTotal = dias * 24 + horas;
        const minutosTotal = horasTotal * 60 + minutos;
        const segundosTotal = minutosTotal * 60 + segundos;
        
        // Atualizar elementos DOM
        atualizarNumeroAnimado('dias', dias);
        atualizarNumeroAnimado('horas', horasTotal);
        atualizarNumeroAnimado('minutos', minutosTotal);
        atualizarNumeroAnimado('segundos', segundosTotal);
        
        // Atualizar estatísticas
        updateStats(dias);
    }
    
    // Função para atualizar número com animação
    function atualizarNumeroAnimado(id, valor) {
        const elemento = document.getElementById(id);
        if (!elemento) return;
        
        const valorAtual = parseInt(elemento.textContent.replace(/\./g, '')) || 0;
        if (valor !== valorAtual) {
            animateCount(elemento, valorAtual, valor);
        }
    }
    
    // Função para animar contagem
    function animateCount(element, start, end) {
        const duration = 1000;
        const startTime = performance.now();
        
        function updateCount(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(start + (end - start) * easeOutQuart);
            
            element.textContent = formatarNumero(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = formatarNumero(end);
            }
        }
        
        requestAnimationFrame(updateCount);
    }
    
    // Atualizar estatísticas
    function updateStats(dias) {
        // Estatísticas principais
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            if (!isNaN(target)) {
                const current = parseInt(stat.textContent) || 0;
                if (current !== target) {
                    animateCount(stat, current, target);
                }
            }
        });
        
        // Atualizar footer
        const footerDias = document.getElementById('footer-dias');
        const footerMeses = document.getElementById('footer-meses');
        
        if (footerDias) {
            const currentDias = parseInt(footerDias.textContent) || 0;
            if (currentDias !== dias) {
                animateCount(footerDias, currentDias, dias);
            }
        }
        
        if (footerMeses) {
            const meses = Math.floor(dias / 30.44);
            const currentMeses = parseInt(footerMeses.textContent) || 0;
            if (currentMeses !== meses) {
                animateCount(footerMeses, currentMeses, meses);
            }
        }
    }
    
    // Atualizar imediatamente e a cada segundo
    atualizarContagem();
    setInterval(atualizarContagem, 1000);
}

// Ajustar tamanho da fonte para números grandes
function ajustarTamanhoFonteNumeros() {
    const numeros = document.querySelectorAll('.countdown-number, .stat-number');
    
    numeros.forEach(numero => {
        const texto = numero.textContent;
        const comprimento = texto.length;
        
        // Ajustar tamanho da fonte baseado no comprimento do número
        if (comprimento > 9) {
            numero.style.fontSize = '1.8rem';
        } else if (comprimento > 6) {
            numero.style.fontSize = '2.2rem';
        } else if (comprimento > 4) {
            numero.style.fontSize = '2.5rem';
        } else {
            numero.style.fontSize = '';
        }
    });
}

// Animações ao scroll
function inicializarAnimaçõesScroll() {
    const elementos = document.querySelectorAll('.animate-on-scroll');
    
    function verificarVisibilidade() {
        elementos.forEach(elemento => {
            const posicao = elemento.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (posicao.top < windowHeight - 100) {
                elemento.classList.add('animated');
            }
        });
    }
    
    // Verificar visibilidade ao carregar e ao scroll
    verificarVisibilidade();
    window.addEventListener('scroll', verificarVisibilidade);
    
    // Adicionar delay progressivo aos elementos
    elementos.forEach((elemento, index) => {
        elemento.style.transitionDelay = `${index * 0.1}s`;
    });
}

// Inicializar carrossel de momentos
function inicializarCarrossel() {
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (!carouselTrack || !prevBtn || !nextBtn) return;
    
    const cards = document.querySelectorAll('.momento-card');
    if (cards.length === 0) return;
    
    const cardWidth = cards[0].offsetWidth + 30; // width + gap
    let currentPosition = 0;
    const maxPosition = -((cards.length - 1) * cardWidth);
    
    function updateCarousel() {
        carouselTrack.style.transform = `translateX(${currentPosition}px)`;
        
        // Desabilitar botões nos limites
        prevBtn.disabled = currentPosition >= 0;
        nextBtn.disabled = currentPosition <= maxPosition;
        
        prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
        nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
    }
    
    prevBtn.addEventListener('click', () => {
        if (currentPosition < 0) {
            currentPosition += cardWidth;
            updateCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentPosition > maxPosition) {
            currentPosition -= cardWidth;
            updateCarousel();
        }
    });
    
    // Swipe para mobile
    let startX = 0;
    let endX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) {
            if (diff > 0 && currentPosition > maxPosition) {
                currentPosition -= cardWidth;
            } else if (diff < 0 && currentPosition < 0) {
                currentPosition += cardWidth;
            }
            updateCarousel();
        }
    });
    
    // Inicializar
    updateCarousel();
}

// Inicializar botões interativos
function inicializarBotõesInterativos() {
    // Botão de envelope
    const envelope = document.querySelector('.envelope');
    if (envelope) {
        envelope.addEventListener('click', function() {
            this.classList.toggle('open');
        });
    }
    
    // Botão de música
    const playSongBtn = document.querySelector('.play-song-btn');
    const audio = document.getElementById('love-song');
    
    if (playSongBtn && audio) {
        let isPlaying = false;
        
        playSongBtn.addEventListener('click', function() {
            if (isPlaying) {
                audio.pause();
                this.innerHTML = '<i class="fas fa-music"></i> Tocar Nossa Música';
            } else {
                audio.play().catch(e => {
                    console.log('Reprodução automática bloqueada:', e);
                    document.addEventListener('click', function playOnClick() {
                        audio.play();
                        document.removeEventListener('click', playOnClick);
                    }, { once: true });
                });
                this.innerHTML = '<i class="fas fa-pause"></i> Pausar Música';
            }
            isPlaying = !isPlaying;
        });
        
        audio.addEventListener('ended', function() {
            isPlaying = false;
            playSongBtn.innerHTML = '<i class="fas fa-music"></i> Tocar Nossa Música';
        });
    }
}

// Inicializar sistema de confete
function inicializarConfetti() {
    const confettiBtn = document.querySelector('.confetti-btn');
    
    if (confettiBtn) {
        confettiBtn.addEventListener('click', criarConfetti);
    }
    
    // Também criar confetti ao chegar no final da página
    let hasCreatedBottomConfetti = false;
    window.addEventListener('scroll', function() {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100 && !hasCreatedBottomConfetti) {
            criarConfetti();
            hasCreatedBottomConfetti = true;
            
            setTimeout(() => {
                hasCreatedBottomConfetti = false;
            }, 5000);
        }
    });
}

function criarConfetti() {
    const colors = ['#FF7BAC', '#6A5ACD', '#FFB347', '#7ED8C3', '#FFFFFF'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        const startX = Math.random() * window.innerWidth;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        
        confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            top: -20px;
            left: ${startX}px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            opacity: 0;
            z-index: 10000;
            pointer-events: none;
            transform: rotate(${Math.random() * 360}deg);
        `;
        
        document.body.appendChild(confetti);
        
        const animationDuration = Math.random() * 3000 + 2000;
        const fallDistance = window.innerHeight + 50;
        const horizontalMove = (Math.random() - 0.5) * 200;
        
        const keyframes = [
            { 
                transform: `translate(0, 0) rotate(0deg)`,
                opacity: 0
            },
            { 
                transform: `translate(${horizontalMove}px, ${fallDistance * 0.3}px) rotate(120deg)`,
                opacity: 1
            },
            { 
                transform: `translate(${horizontalMove * 1.5}px, ${fallDistance}px) rotate(360deg)`,
                opacity: 0
            }
        ];
        
        const animation = confetti.animate(keyframes, {
            duration: animationDuration,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// Inicializar áudio
function inicializarAudio() {
    const audio = document.getElementById('love-song');
    if (audio) {
        audio.volume = 0.5;
        audio.load();
    }
}

// Animações especiais para a página principal
function inicializarAnimaçõesEspeciais() {
    // Efeito de digitação no título
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
    
    // Criar algumas estrelas cadentes ocasionais
    setInterval(() => {
        if (Math.random() > 0.7) {
            createShootingStar();
        }
    }, 10000);
}

function createShootingStar() {
    const star = document.createElement('div');
    star.style.cssText = `
        position: fixed;
        width: 2px;
        height: 50px;
        background: linear-gradient(to bottom, transparent, white, transparent);
        top: ${Math.random() * 50}px;
        left: ${Math.random() * 100}vw;
        opacity: 0;
        z-index: 1;
        pointer-events: none;
        transform: rotate(-45deg);
    `;
    
    document.body.appendChild(star);
    
    const animation = star.animate([
        { 
            transform: 'rotate(-45deg) translateX(0) translateY(0)',
            opacity: 0 
        },
        { 
            transform: 'rotate(-45deg) translateX(200px) translateY(200px)',
            opacity: 1 
        },
        { 
            transform: 'rotate(-45deg) translateX(400px) translateY(400px)',
            opacity: 0 
        }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => star.remove();
}

// Corrigir links para páginas internas
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    }
});



// Contador animado para a seção de contagem
function animateCounters() {
    const counters = document.querySelectorAll('.countdown-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\./g, ''));
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString('pt-BR');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('pt-BR');
            }
        };
        
        // Iniciar animação quando a seção estiver visível
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Botão de renovar promessas
document.addEventListener('DOMContentLoaded', function() {
    animateCounters();
    
    const renewButton = document.getElementById('renewVows');
    if (renewButton) {
        renewButton.addEventListener('click', function() {
            // Criar efeito de confete
            createConfetti();
            
            // Mostrar mensagem
            const message = document.createElement('div');
            message.className = 'vow-renewed-message';
            message.innerHTML = `
                <i class="fas fa-heart"></i>
                <p>Nossas promessas foram renovadas com amor!</p>
                <small>Amor infinito confirmado ❤️</small>
            `;
            document.querySelector('.commitment-button-container').appendChild(message);
            
            // Remover mensagem após 3 segundos
            setTimeout(() => {
                message.remove();
            }, 3000);
            
            // Animação no botão
            this.innerHTML = `
                <i class="fas fa-check"></i>
                <span>Promessas Renovadas!</span>
            `;
            this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                this.innerHTML = `
                    <i class="fas fa-redo"></i>
                    <span>Renovar Novamente</span>
                `;
                this.style.background = 'linear-gradient(135deg, #f472b6, #ec4899)';
            }, 2000);
        });
    }
});

// Função de confete
function createConfetti() {
    const colors = ['#f472b6', '#ec4899', '#60a5fa', '#8b5cf6', '#10b981'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -20px;
            left: ${Math.random() * 100}vw;
            border-radius: 50%;
            z-index: 9999;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        // Animação
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// Adicione este CSS para os confetes
const style = document.createElement('style');
style.textContent = `
    .vow-renewed-message {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        text-align: center;
        z-index: 10000;
        animation: fadeInOut 3s ease;
    }
    
    .vow-renewed-message i {
        font-size: 3rem;
        color: #f472b6;
        margin-bottom: 15px;
        animation: heartbeat 1s infinite;
    }
    
    .vow-renewed-message p {
        margin: 10px 0;
        color: #333;
        font-weight: 600;
    }
    
    .vow-renewed-message small {
        color: #666;
        font-style: italic;
    }
    
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20%, 80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(style);

// Ajustar tamanho dos números ao redimensionar
window.addEventListener('resize', ajustarTamanhoFonteNumeros);