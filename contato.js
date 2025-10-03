// Classe principal da página de contato
class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.initMobileMenu();
        this.initHeroAnimations();
        this.initTabs();
        this.initFAQ();
        this.initScrollEffects();
        this.initSmoothScroll();
        this.initAnimations();
        this.initHologramCards();
    }

    // Menu Mobile
    initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const sidebar = document.getElementById('sidebar');
        const sidebarClose = document.querySelector('.sidebar-close');

        if (hamburger && sidebar) {
            hamburger.addEventListener('click', () => {
                sidebar.classList.add('show');
                hamburger.classList.add('active');
                document.body.style.overflow = 'hidden';
            });

            if (sidebarClose) {
                sidebarClose.addEventListener('click', () => {
                    sidebar.classList.remove('show');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                });
            }

            // Fechar ao clicar em links do sidebar
            document.querySelectorAll('.sidebar-link').forEach(link => {
                link.addEventListener('click', () => {
                    sidebar.classList.remove('show');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Fechar ao clicar fora do sidebar
            sidebar.addEventListener('click', (e) => {
                if (e.target === sidebar) {
                    sidebar.classList.remove('show');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    }

    // Animações do Hero
    initHeroAnimations() {
        // Animar elementos em sequência
        const elements = ['.hero-title', '.hero-subtitle', '.hero-features', '.hero-actions'];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s ease';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 300 + 500);
            }
        });
    }

    // Sistema de Abas
    initTabs() {
        const tabButtons = document.querySelectorAll('.control-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                
                // Remover active de todos
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Adicionar active ao clicado
                button.classList.add('active');
                const targetTab = document.getElementById(`${tabId}-tab-content`);
                if (targetTab) {
                    targetTab.classList.add('active');
                }
            });
        });
    }

    // FAQ Accordion
    initFAQ() {
        const accordionItems = document.querySelectorAll('.accordion-item');
        
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Fechar todos os itens
                accordionItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                
                // Abrir o item clicado se não estava ativo
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // Efeitos de Scroll
    initScrollEffects() {
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (header) {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        });

        // Animação ao scroll com Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observar elementos para animação
        document.querySelectorAll('.hologram-card, .accordion-item, .feature, .map-container-3d, .faq-orb').forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    }

    // Scroll Suave
    initSmoothScroll() {
        // Scroll para seções internas
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href !== '#' && href.startsWith('#') && !href.includes('tab')) {
                    e.preventDefault();
                    this.scrollToSection(href);
                }
            });
        });
    }

    scrollToSection(selector) {
        const target = document.querySelector(selector);
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Efeitos nos cards holográficos
    initHologramCards() {
        const cards = document.querySelectorAll('.hologram-card');
        
        cards.forEach((card, index) => {
            // Adicionar índice para animação em sequência
            card.style.setProperty('--index', index);
            
            // Efeito de tilt nos cards (apenas em desktop)
            if (window.innerWidth > 768) {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateY = (x - centerX) / 25;
                    const rotateX = (centerY - y) / 25;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                });
            }
            
            // Adicionar funcionalidade de clique
            card.addEventListener('click', () => {
                const method = card.getAttribute('data-method');
                this.handleContactMethod(method);
            });
        });
    }

    // Manipular método de contato selecionado
    handleContactMethod(method) {
        switch(method) {
            case 'voice':
                window.location.href = 'tel:+258858518171';
                break;
            case 'whatsapp':
                window.open('https://wa.me/258858518171', '_blank');
                break;
            case 'message':
                this.scrollToSection('#form-tab');
                break;
        }
    }

    // Animações gerais
    initAnimations() {
        // Iniciar animação da bola roxa do FAQ
        this.initFaqOrbAnimation();
    }

    // Animação da bola roxa do FAQ
    initFaqOrbAnimation() {
        const orbCore = document.querySelector('.orb-core');
        const orbParticle = document.querySelector('.orb-particle');
        
        if (orbCore && orbParticle) {
            // A animação CSS já está definida, apenas garantimos que está funcionando
            console.log('Animação da bola roxa do FAQ iniciada');
        }
    }
}

// Função para definir link ativo na sidebar
function setActiveSidebarLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'contato.html';
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === 'contato.html' && linkHref === 'contato.html')) {
            link.classList.add('active');
        }
    });
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
    setActiveSidebarLink();
    
    // Também atualiza quando clica nos links da sidebar
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(setActiveSidebarLink, 100);
        });
    });
});

// Atualizar ao mudar a hash da URL
window.addEventListener('hashchange', setActiveSidebarLink);