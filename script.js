// Inicialização dos ícones Lucide
document.addEventListener('DOMContentLoaded', function() {

    new Swiper(".testimonials-container", {
        spaceBetween: 24,
        loop: true,
        grabCursor: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            576: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 48,
            },
        },
    });
    
    // Inicializa os ícones do Lucide
    lucide.createIcons();
    
    // Animações de entrada quando elementos entram na viewport
    setupScrollAnimations();

    setupCarousel(); // Added carousel setup

    // Configuração do botão flutuante
    setupFloatingCTA();
    
    // Smooth scroll para links internos
    setupSmoothScroll();
    
    // Animação de entrada inicial
    setTimeout(() => {
        document.body.classList.add('loaded');
        animateHeroElements();
    }, 100);

    AOS.init({
    once: true // anima só uma vez (economiza processamento)
    });
});

// Configuração do carrossel
function setupCarousel() {
    const cards = document.querySelectorAll(".about-image .card");
    const dots = document.querySelectorAll(".about-image .dot");
    const leftArrow = document.querySelector(".about-image .nav-arrow.left");
    const rightArrow = document.querySelector(".about-image .nav-arrow.right");
    let currentIndex = 0;
    let isAnimating = false;

    function updateCarousel(newIndex) {
        if (isAnimating) return;
        isAnimating = true;

        currentIndex = (newIndex + cards.length) % cards.length;

        cards.forEach((card, i) => {
            const offset = (i - currentIndex + cards.length) % cards.length;

            card.classList.remove(
                "center",
                "left-1",
                "left-2",
                "right-1",
                "right-2",
                "hidden"
            );

            if (offset === 0) {
                card.classList.add("center");
            } else if (offset === 1) {
                card.classList.add("right-1");
            } else if (offset === 2) {
                card.classList.add("right-2");
            } else if (offset === cards.length - 1) {
                card.classList.add("left-1");
            } else if (offset === cards.length - 2) {
                card.classList.add("left-2");
            } else {
                card.classList.add("hidden");
            }
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });

        setTimeout(() => {
            isAnimating = false;
        }, 800);
    }

    leftArrow.addEventListener("click", () => {
        updateCarousel(currentIndex - 1);
    });

    rightArrow.addEventListener("click", () => {
        updateCarousel(currentIndex + 1);
    });

    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            updateCarousel(i);
        });
    });

    cards.forEach((card, i) => {
        card.addEventListener("click", () => {
            updateCarousel(i);
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            updateCarousel(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            updateCarousel(currentIndex + 1);
        }
    });

    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                updateCarousel(currentIndex + 1);
            } else {
                updateCarousel(currentIndex - 1);
            }
        }
    }

    updateCarousel(0);
}

// Configuração das animações no scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                // Anima elementos filhos com delay
                const children = entry.target.querySelectorAll('.benefit-item, .target-item, .module-card, .testimonial-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });

                if (entry.target.classList.contains('benefits-grid')) {
                entry.target.classList.add('animate-in');
                }
            }
        });
    }, observerOptions);

    // Observa seções principais
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    const benefitGrid = document.querySelector('.benefits-grid');
    if (benefitGrid) observer.observe(benefitGrid);


    // Configuração inicial para elementos que devem animar
    const animatedElements = document.querySelectorAll('.benefit-item, .target-item, .module-card, .testimonial-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });
}

// Animação inicial dos elementos do hero
function animateHeroElements() {
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 200);
    }
    
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateY(50px)';
        heroImage.style.transition = 'all 1s ease-out';
        
        setTimeout(() => {
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateY(0)';
        }, 400);
    }
}

// Configuração do botão flutuante CTA
function setupFloatingCTA() {
    const floatingCTA = document.getElementById('floating-cta');
    const heroSection = document.getElementById('hero');
    const ctaSection = document.getElementById('cta');
    
    if (!floatingCTA || !heroSection || !ctaSection) return;

    const observer = new IntersectionObserver((entries) => {
        const heroVisible = entries.find(entry => entry.target === heroSection)?.isIntersecting;
        const ctaVisible = entries.find(entry => entry.target === ctaSection)?.isIntersecting;
        
        // Mostra o botão flutuante quando não está na hero nem na seção CTA
        if (!heroVisible && !ctaVisible) {
            floatingCTA.classList.add('visible');
        } else {
            floatingCTA.classList.remove('visible');
        }
    }, {
        threshold: 0.1
    });

    observer.observe(heroSection);
    observer.observe(ctaSection);
}

// Configuração de smooth scroll
// function setupSmoothScroll() {
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function (e) {
//             e.preventDefault();
//             const target = document.querySelector(this.getAttribute('href'));
//             if (target) {
//                 target.scrollIntoView({
//                     behavior: 'smooth',
//                     block: 'start'
//                 });
//             }
//         });
//     });
// }

// Função para scroll para a oferta (chamada pelos botões CTA)
function scrollToOffer() {
    const ctaSection = document.getElementById('cta');
    if (ctaSection) {
        ctaSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
        // Adiciona um efeito de pulse no botão CTA
        const ctaButton = ctaSection.querySelector('.btn-cta-large');
        if (ctaButton) {
            ctaButton.style.animation = 'pulse-glow 0.6s ease-out';
            setTimeout(() => {
                ctaButton.style.animation = 'pulse-glow 2s infinite';
            }, 600);
        }
    }
    
    // Tracking de evento (pode ser integrado com Google Analytics)
    trackEvent('CTA_Click', 'scroll_to_offer');
}

// Função para simular reprodução de vídeo
function playVideo() {
    const videoContainer = document.querySelector('.video-container');
    const playButton = document.querySelector('.play-button');
    
    if (videoContainer && playButton) {
        // Efeito visual de clique
        playButton.style.transform = 'scale(0.9)';
        setTimeout(() => {
            playButton.style.transform = 'scale(1.1)';
        }, 150);
        
        // Aqui você pode integrar com um player de vídeo real
        // Por exemplo: YouTube, Vimeo, ou um player customizado
        alert('Aqui seria reproduzido o vídeo #meudesafioécomigo');
        
        // Tracking de evento
        trackEvent('Video_Play', 'teaser_video');
    }
}

// Função para ação de compra
function buyNow() {
    // Efeito visual no botão
    const button = event.target;
    const originalText = button.textContent;
    
    button.style.transform = 'scale(0.95)';
    button.textContent = '⏳ Processando...';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.textContent = originalText;
        
        // Aqui você integraria com a plataforma de pagamento
        // Por exemplo: Stripe, PayPal, Hotmart, etc.
        alert('Redirecionando para pagamento seguro...');
        
        // Tracking de evento
        trackEvent('Purchase_Intent', 'buy_now_click');
    }, 1000);
}

// Sistema simples de tracking de eventos
function trackEvent(eventName, eventDetails) {
    console.log(`Evento rastreado: ${eventName} - ${eventDetails}`);
    
    // Integração com Google Analytics (exemplo)
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            'event_category': 'Landing_Page',
            'event_label': eventDetails,
            'value': 1
        });
    }
    
    // Integração com Facebook Pixel (exemplo)
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, {
            content_name: eventDetails
        });
    }
}

// Contador regressivo (opcional)
function startCountdown(targetDate) {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            countdownElement.innerHTML = "Oferta expirada!";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Validação de formulário (se houver)
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// Função para lazy loading de imagens
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Parallax suave para elementos decorativos
function setupParallax() {
    const parallaxElements = document.querySelectorAll('.deco-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Inicialização de recursos adicionais
window.addEventListener('load', () => {
    setupLazyLoading();
    setupParallax();
    
    // Exemplo de inicialização de contador (7 dias a partir de agora)
    const futureDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
    startCountdown(futureDate);
});

// Prevenção de clique direito e outras proteções (opcional)
//document.addEventListener('contextmenu', function(e) {
// //  e.preventDefault();
//});



 // document.addEventListener('keydown', function(e) {
                                                            // Desabilita F12, Ctrl+Shift+I, Ctrl+Shift+C, Ctrl+U
 //   if (e.keyCode === 123 || 
 //       (e.ctrlKey && e.shiftKey && e.keyCode === 73) ||
 //       (e.ctrlKey && e.shiftKey && e.keyCode === 67) ||
 //       (e.ctrlKey && e.keyCode === 85)) {
 //       e.preventDefault();
 //   }
 // });


// PWA Service Worker (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado: ', registration);
            })
            .catch(registrationError => {
                console.log('SW falhou: ', registrationError);
            });
    });
}

// Performance monitoring
window.addEventListener('load', () => {
    setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
        
        if (loadTime > 3000) {
            console.warn('Página carregou devagar:', loadTime + 'ms');
        }
        
        trackEvent('Page_Performance', `load_time_${Math.round(loadTime)}ms`);
    }, 0);
});

// Função para configurar os textos nas linhas diagonais
function setupDiagonalText() {
    const diagonalLines = document.querySelectorAll('.diagonal-line');
    
    // Listas de textos para cada linha
    const textsDiagonal1 = ['Disciplina', 'Transformação', 'Hábitos', 'Conquista'];
    const textsDiagonal2 = ['Transformação', 'Disciplina', 'Conquista', 'Hábitos'];
    
    diagonalLines.forEach((line, index) => {
        const texts = index === 0 ? textsDiagonal1 : textsDiagonal2; // Escolhe a lista de textos
        const lineWidth = window.innerWidth * 1.2; // 120% da largura da tela
        const textWidth = 120; // Estimativa da largura média de cada texto (ajuste conforme necessário)
        const textCount = Math.ceil((lineWidth * 2) / (textWidth + 30)); // Inclui margem de 30px
        
        // Limpa o conteúdo existente
        line.innerHTML = '';
        
        // Adiciona textos duas vezes para loop contínuo
        for (let i = 0; i < textCount * 2; i++) {
            const textElement = document.createElement('span');
            textElement.className = 'line-text';
            textElement.textContent = texts[i % texts.length]; // Alterna entre os textos
            line.appendChild(textElement);
        }
        
        // Armazena a largura total da primeira sequência para a animação
        line.dataset.textSequenceWidth = (textCount * (textWidth + 30)) + 'px';
    });
    
    // Ajusta a animação para usar a largura da sequência
    document.querySelectorAll('.diagonal-line').forEach(line => {
        const sequenceWidth = parseFloat(line.dataset.textSequenceWidth);
        line.style.animation = `infinite-scroll 20s linear infinite`;
        line.style.setProperty('--sequence-width', `-${sequenceWidth}px`);
    });
}

// Configuração inicial e ao redimensionar
document.addEventListener('DOMContentLoaded', () => {
    setupDiagonalText();
    window.addEventListener('resize', setupDiagonalText);
});

// MixItUp para filtragem
let mixerPortfolio = mixitup('.work-container', {
  selectors: {
    target: '.work-card'
  },
  animation: {
    duration: 300
  }
});

// Ativação dos botões de filtro
const linkWork = document.querySelectorAll('.work-item');

function activeWork() {
  linkWork.forEach(l => l.classList.remove('active-work'));
  this.classList.add('active-work');
}

linkWork.forEach(l => l.addEventListener('click', activeWork));

// Abrir popup ao clicar no botão
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('work-button')) {
    togglePortfolioPopup();
    portfolioItemDetails(e.target.parentElement);
  }
});

function togglePortfolioPopup() {
  document.querySelector('.portfolio-popup').classList.toggle('open');
}

document.querySelector('.portfolio-popup-close').addEventListener('click', togglePortfolioPopup);

// Preencher popup com dados do card
function portfolioItemDetails(portfolioItem) {
  document.querySelector('.portfolio-popup-img').src = portfolioItem.querySelector('.work-img').src;
  document.querySelector('.portfolio-popup-subtitle span').textContent = portfolioItem.querySelector('.work-title').textContent;
  document.querySelector('.portfolio-popup-body').innerHTML = portfolioItem.querySelector('.portfolio-item-details').innerHTML;
}

// Funcionalidade do acordeão de FAQ
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');
    
    question.addEventListener('click', () => {
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.display = 'none';
          otherItem.querySelector('.faq-icon').textContent = '+';
        }
      });
      
      const isActive = item.classList.contains('active');
      
      if (isActive) {
        item.classList.remove('active');
        answer.style.display = 'none';
        icon.textContent = '+';
      } else {
        item.classList.add('active');
        answer.style.display = 'block';
        icon.textContent = '×';
      }
    });
  });