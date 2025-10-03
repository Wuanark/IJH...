// JavaScript para a página Sobre Nós - IJH Investimentos
document.addEventListener('DOMContentLoaded', function() {
  // =============================================
  // 1. CONFIGURAÇÃO DO MENU MOBILE
  // =============================================
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.querySelector('.sidebar-close');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  
  // Abrir/fechar sidebar
  if (hamburger && sidebar) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = !sidebar.classList.contains('show');
      
      sidebar.classList.toggle('show');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      sidebar.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }
  
  // Fechar sidebar ao clicar no X
  if (sidebarClose) {
    sidebarClose.addEventListener('click', function() {
      sidebar.classList.remove('show');
      if (hamburger) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      sidebar.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }
  
  // Fechar sidebar ao clicar em um link
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
      sidebar.classList.remove('show');
      if (hamburger) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      sidebar.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
  
  // Fechar sidebar ao clicar fora
  document.addEventListener('click', function(event) {
    if (sidebar && sidebar.classList.contains('show') && 
        !sidebar.contains(event.target) && 
        !hamburger.contains(event.target)) {
      sidebar.classList.remove('show');
      if (hamburger) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      sidebar.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
  
  // =============================================
  // 2. IDENTIFICAÇÃO DA PÁGINA ATUAL
  // =============================================
  function setActiveNavLink() {
    // Obter o caminho atual da página
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    
    console.log('Página atual:', currentPage); // Para debug
    
    // Remover classe active de todos os links
    const allNavLinks = document.querySelectorAll('.nav-link-item, .sidebar-link');
    allNavLinks.forEach(link => {
      link.classList.remove('active');
    });
    
    // Adicionar classe active aos links correspondentes
    allNavLinks.forEach(link => {
      const linkHref = link.getAttribute('href');
      
      if (linkHref) {
        const linkPage = linkHref.split('/').pop();
        
        // Caso 1: Link corresponde exatamente à página atual
        if (linkPage === currentPage) {
          link.classList.add('active');
        }
        // Caso 2: Página inicial (index.html)
        else if (currentPage === 'index.html' && (linkHref === 'index.html' || linkHref === './index.html')) {
          link.classList.add('active');
        }
        // Caso 3: Página Sobre Nós (caso especial)
        else if (currentPage === 'SobreNos.html' && linkHref.includes('SobreNos.html')) {
          link.classList.add('active');
        }
        // Caso 4: Para outras páginas
        else if (linkHref.includes(currentPage) && currentPage !== 'index.html') {
          link.classList.add('active');
        }
      }
    });
    
    // Fallback: Se nenhum link foi ativado, ativar baseado no URL completo
    if (!document.querySelector('.nav-link-item.active') && !document.querySelector('.sidebar-link.active')) {
      allNavLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref && currentPath.includes(linkHref.replace('./', '').replace('/', ''))) {
          link.classList.add('active');
        }
      });
    }
  }
  
  // =============================================
  // 3. ANIMAÇÃO DOS CONTADORES
  // =============================================
  function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
  
  function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    if (statNumbers.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            statNumbers.forEach(stat => {
              const target = parseInt(stat.getAttribute('data-count'));
              if (!isNaN(target)) {
                animateCounter(stat, 0, target, 2000);
              }
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.5 });
      
      const heroStats = document.querySelector('.hero-stats');
      if (heroStats) {
        observer.observe(heroStats);
      }
    }
  }
  
  // =============================================
  // 4. SISTEMA DE ABAS
  // =============================================
  function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        
        // Remover classe active de todos os botões e painéis
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Adicionar classe active ao botão e painel atual
        this.classList.add('active');
        const targetPane = document.getElementById(tabId);
        if (targetPane) {
          targetPane.classList.add('active');
        }
      });
    });
  }
  
  // =============================================
  // 5. ANIMAÇÃO AO ROLAR A PÁGINA
  // =============================================
  function initScrollAnimations() {
    const elementsToAnimate = document.querySelectorAll(
      '.process-step, .mv-card, .impact-stat, .process-card'
    );
    
    // Configurar estado inicial dos elementos
    elementsToAnimate.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    
    elementsToAnimate.forEach(element => {
      observer.observe(element);
    });
  }
  
  // =============================================
  // 6. NAVEGAÇÃO SUAVE PARA ÂNCORAS
  // =============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href.startsWith('#')) {
          e.preventDefault();
          const targetElement = document.querySelector(href);
          
          if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }
  
  // =============================================
  // 7. HEADER COM EFEITO DE SCROLL
  // =============================================
  function initHeaderScroll() {
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      lastScrollY = window.scrollY;
    });
  }
  
  // =============================================
  // 8. ANIMAÇÃO DOS CARDS FLUTUANTES
  // =============================================
  function initFloatingCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
      // Aplicar delay sequencial para criar efeito de onda
      card.style.animationDelay = `${index * 0.2}s`;
    });
  }
  
  // =============================================
  // 9. CONTADORES CIRCULARES (SEÇÃO IMPACTO)
  // =============================================
  function initCircleCounters() {
    const statCircles = document.querySelectorAll('.stat-circle[data-percent]');
    
    if (statCircles.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            statCircles.forEach(circle => {
              const percent = parseInt(circle.getAttribute('data-percent'));
              const duration = parseInt(circle.getAttribute('data-duration')) || 2000;
              const valueElement = circle.querySelector('.stat-value');
              
              if (valueElement && !isNaN(percent)) {
                animateCounter(valueElement, 0, percent, duration);
              }
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.5 });
      
      const impactStats = document.querySelector('.impact-stats');
      if (impactStats) {
        observer.observe(impactStats);
      }
    }
  }
  
  // =============================================
  // 10. INICIALIZAÇÃO DE TODAS AS FUNCIONALIDADES
  // =============================================
  function init() {
    setActiveNavLink();
    initCounters();
    initTabs();
    initScrollAnimations();
    initSmoothScroll();
    initHeaderScroll();
    initFloatingCards();
    initCircleCounters();
    
    console.log('JavaScript da página Sobre Nós carregado com sucesso!');
  }
  
  // Inicializar quando o DOM estiver pronto
  init();
  
  // Reforçar a identificação da página após um pequeno delay
  setTimeout(setActiveNavLink, 100);
});

// Função auxiliar para debug - pode ser removida em produção
function debugPageDetection() {
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop();
  console.log('=== DEBUG DETECÇÃO DE PÁGINA ===');
  console.log('URL Completo:', window.location.href);
  console.log('Caminho:', currentPath);
  console.log('Página:', currentPage);
  console.log('Links ativos:', document.querySelectorAll('.nav-link-item.active, .sidebar-link.active').length);
  console.log('=================================');
}

// Executar debug se necessário (descomente a linha abaixo para ativar)
// debugPageDetection();