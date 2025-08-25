// Menu mobile toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Animação de contadores
function animateCounters() {
    const counters = document.querySelectorAll('.stat .number');
    
    counters.forEach(counter => {
        const target = counter.textContent;
        const isPrice = target.includes('R$');
        const numericValue = isPrice ? 
            parseInt(target.replace(/[^0-9]/g, '')) : 
            parseInt(target.replace(/[^0-9]/g, ''));
        
        let current = 0;
        const increment = numericValue / 100;
        
        const updateCounter = () => {
            if (current < numericValue) {
                current += increment;
                if (isPrice) {
                    counter.textContent = `R$ ${Math.floor(current / 1000000)}M+`;
                } else {
                    counter.textContent = `${Math.floor(current)}+`;
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer para animações
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animar contadores quando a seção hero estiver visível
            if (entry.target.classList.contains('hero')) {
                setTimeout(animateCounters, 500);
            }
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.course-card, .payment-card, .achievement, .hero').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Funcionalidade do player de vídeo
document.querySelectorAll('.video-placeholder').forEach(placeholder => {
    placeholder.addEventListener('click', function() {
        // Simular abertura de modal de vídeo
        const modal = createVideoModal();
        document.body.appendChild(modal);
        
        // Fechar modal ao clicar fora
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    });
});

function createVideoModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const videoContainer = document.createElement('div');
    videoContainer.style.cssText = `
        width: 90%;
        max-width: 800px;
        aspect-ratio: 16/9;
        background: #000;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.2rem;
        position: relative;
    `;
    
    const closeButton = document.createElement('button');
    closeButton.innerHTML = '×';
    closeButton.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
    `;
    
    closeButton.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    videoContainer.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-play-circle" style="font-size: 4rem; margin-bottom: 1rem; display: block;"></i>
            <p>Vídeo de demonstração seria carregado aqui</p>
            <p style="font-size: 0.9rem; opacity: 0.7; margin-top: 1rem;">Clique fora para fechar</p>
        </div>
    `;
    
    videoContainer.appendChild(closeButton);
    modal.appendChild(videoContainer);
    
    return modal;
}

// Formulário de contato
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simular envio do formulário
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            submitButton.textContent = 'Mensagem Enviada!';
            submitButton.style.background = '#00b894';
            
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                submitButton.style.background = '';
                this.reset();
            }, 2000);
        }, 1500);
    });
}

// Botões de compra dos cursos
document.querySelectorAll('.course-card .btn-primary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const courseCard = this.closest('.course-card');
        const courseName = courseCard.querySelector('h3').textContent;
        const coursePrice = courseCard.querySelector('.new-price').textContent;
        
        // Simular redirecionamento para checkout
        const modal = createCheckoutModal(courseName, coursePrice);
        document.body.appendChild(modal);
    });
});

function createCheckoutModal(courseName, coursePrice) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const checkoutContainer = document.createElement('div');
    checkoutContainer.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        text-align: center;
        position: relative;
    `;
    
    checkoutContainer.innerHTML = `
        <button onclick="document.body.removeChild(this.closest('.modal'))" style="
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
        ">×</button>
        <h3 style="color: #2d3436; margin-bottom: 1rem;">Finalizar Compra</h3>
        <div style="background: #f8f9fa; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem;">
            <h4 style="color: #6c5ce7;">${courseName}</h4>
            <p style="font-size: 1.2rem; font-weight: 600; color: #2d3436;">${coursePrice}</p>
        </div>
        <p style="margin-bottom: 1.5rem; color: #636e72;">Escolha sua forma de pagamento:</p>
        <div style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
            <button class="payment-option" data-method="credit">💳 Cartão de Crédito</button>
            <button class="payment-option" data-method="boleto">📄 Boleto Bancário</button>
            <button class="payment-option" data-method="pix">📱 PIX</button>
            <button class="payment-option" data-method="fgts">🏦 FGTS</button>
        </div>
        <p style="font-size: 0.9rem; color: #636e72;">Você será redirecionado para a página de pagamento</p>
    `;
    
    // Estilizar botões de pagamento
    const style = document.createElement('style');
    style.textContent = `
        .payment-option {
            padding: 1rem;
            border: 2px solid #e9ecef;
            border-radius: 10px;
            background: white;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1rem;
        }
        .payment-option:hover {
            border-color: #6c5ce7;
            background: #f8f9fa;
        }
    `;
    document.head.appendChild(style);
    
    // Adicionar funcionalidade aos botões de pagamento
    checkoutContainer.querySelectorAll('.payment-option').forEach(button => {
        button.addEventListener('click', function() {
            const method = this.dataset.method;
            let message = '';
            
            switch(method) {
                case 'credit':
                    message = 'Redirecionando para pagamento com cartão...';
                    break;
                case 'boleto':
                    message = 'Gerando boleto bancário...';
                    break;
                case 'pix':
                    message = 'Gerando código PIX...';
                    break;
                case 'fgts':
                    message = 'Redirecionando para processo FGTS...';
                    break;
            }
            
            this.textContent = message;
            this.disabled = true;
            
            setTimeout(() => {
                document.body.removeChild(modal);
                alert('Em um site real, você seria redirecionado para a página de pagamento.');
            }, 2000);
        });
    });
    
    modal.appendChild(checkoutContainer);
    modal.classList.add('modal');
    
    return modal;
}

// Efeito parallax suave no hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Lazy loading para melhor performance
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Adicionar classe active ao link do menu baseado na seção atual
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Adicionar estilo para link ativo
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-menu a.active {
        color: #6c5ce7 !important;
        font-weight: 600;
    }
`;
document.head.appendChild(activeStyle);

console.log('Site da Larissa Gregório carregado com sucesso! 🚀');