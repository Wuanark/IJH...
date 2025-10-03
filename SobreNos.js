// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.querySelector('.sidebar-close');
  
  // Abrir sidebar
  hamburger.addEventListener('click', function() {
    sidebar.classList.add('show');
    hamburger.classList.add('active');
    sidebar.setAttribute('aria-hidden', 'false');
  });
  
  // Fechar sidebar
  sidebarClose.addEventListener('click', function() {
    sidebar.classList.remove('show');
    hamburger.classList.remove('active');
    sidebar.setAttribute('aria-hidden', 'true');
  });
  
  // Fechar sidebar ao clicar em um link
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
      sidebar.classList.remove('show');
      hamburger.classList.remove('active');
      sidebar.setAttribute('aria-hidden', 'true');
    });
  });
  
  // Contadores animados
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000; // 2 segundos
      const step = target / (duration / 16); // 60fps
      let current = 0;
      
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = Math.floor(current);
      }, 16);
    });
  }
  
  // Iniciar contadores quando a seção estiver visível
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    observer.observe(statsSection);
  }
  
  // Animar círculos de porcentagem
  function animateCircles() {
    const circles = document.querySelectorAll('.stat-circle');
    
    circles.forEach(circle => {
      const percent = parseInt(circle.getAttribute('data-percent'));
      const duration = parseInt(circle.getAttribute('data-duration')) || 2000;
      const valueElement = circle.querySelector('.stat-value');
      let current = 0;
      
      // Animar o valor numérico
      const valueTimer = setInterval(() => {
        current += 1;
        if (current >= percent) {
          current = percent;
          clearInterval(valueTimer);
        }
        valueElement.textContent = current;
      }, duration / percent);
      
      // Animar o círculo (gradiente conico)
      let progress = 0;
      const circleTimer = setInterval(() => {
        progress += 1;
        if (progress >= percent) {
          progress = percent;
          clearInterval(circleTimer);
        }
        circle.style.background = `conic-gradient(var(--accent) ${progress}%, var(--card-bg) ${progress}%)`;
      }, duration / percent);
    });
  }
  
  // Iniciar animação dos círculos quando a seção estiver visível
  const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCircles();
        impactObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const impactSection = document.querySelector('.impact-section');
  if (impactSection) {
    impactObserver.observe(impactSection);
  }
  
  // Sistema de abas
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
      document.getElementById(tabId).classList.add('active');
    });
  });
  
  // Efeito de digitação no título
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    
    type();
  }
  
  // Iniciar efeito de digitação quando a seção hero estiver visível
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
          const text = heroTitle.textContent;
          typeWriter(heroTitle, text, 80);
        }
        heroObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const heroSection = document.querySelector('.about-hero');
  if (heroSection) {
    heroObserver.observe(heroSection);
  }
  
  // Header com efeito de scroll
  window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
      header.style.background = 'rgba(10, 15, 26, 0.95)';
      header.style.backdropFilter = 'saturate(180%) blur(10px)';
    } else {
      header.style.background = 'rgba(10, 15, 26, 0.9)';
      header.style.backdropFilter = 'saturate(120%) blur(6px)';
    }
  });
  
  // Efeito parallax nas partículas
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle-circle');
    
    particles.forEach((particle, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      particle.style.transform = `translateY(${yPos}px)`;
    });
  });
  
  // Animações de entrada suave para elementos
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-visible');
      }
    });
  }, { threshold: 0.1 });
  
  // Adicionar classe de animação a elementos
  const fadeElements = document.querySelectorAll('.mv-card, .process-card, .impact-stat');
  fadeElements.forEach(el => {
    el.classList.add('fade-in-element');
    fadeInObserver.observe(el);
  });
  
  // Adicionar estilos CSS para animações de fade-in
  const style = document.createElement('style');
  style.textContent = `
    .fade-in-element {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);
});