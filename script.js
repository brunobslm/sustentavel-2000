// ===== CRIAÇÃO DE PARTICULAS FLUTUANTES =====
function criarParticulas() {
    const container = document.getElementById('particulas');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
        const particula = document.createElement('div');
        particula.className = 'particula';
        
        // Posição aleatória
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';
        
        // Tamanho aleatório
        const tamanho = Math.random() * 10 + 2;
        particula.style.width = tamanho + 'px';
        particula.style.height = tamanho + 'px';
        
        // Cor aleatória (verde, azul, amarelo)
        const cores = ['#4CAF50', '#2196F3', '#FFC107'];
        particula.style.background = cores[Math.floor(Math.random() * cores.length)];
        
        // Animação
        particula.style.animation = `flutuarParticula ${Math.random() * 10 + 10}s linear infinite`;
        particula.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particula);
    }
}

// Estilo para as particulas (adicionar dinamicamente)
const styleParticulas = document.createElement('style');
styleParticulas.textContent = `
    .particula {
        position: absolute;
        border-radius: 50%;
        opacity: 0.3;
        pointer-events: none;
    }
    
    @keyframes flutuarParticula {
        0% {
            transform: translateY(0) rotate(0deg);
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(styleParticulas);

// ===== MENU HAMBURGUER =====
function toggleMenu() {
    const menuLista = document.querySelector('.menu-lista');
    menuLista.classList.toggle('ativo');
}

// ===== CARD 3D =====
function girarCard(elemento) {
    elemento.classList.toggle('girar');
    
    // Feedback visual
    elemento.style.transform = 'scale(0.95)';
    setTimeout(() => {
        elemento.style.transform = 'scale(1)';
    }, 200);
}

// ===== EFEITO DE EXPLOSÃO =====
function explodirEfeito(elemento) {
    // Adiciona classe de efeito
    elemento.style.transform = 'scale(1.1)';
    
    // Cria mini partículas ao redor
    for (let i = 0; i < 10; i++) {
        const particula = document.createElement('div');
        particula.className = 'particula-explosao';
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';
        particula.style.background = `hsl(${Math.random() * 360}, 70%, 50%)`;
        elemento.appendChild(particula);
        
        // Remove após animação
        setTimeout(() => {
            particula.remove();
        }, 1000);
    }
    
    // Volta ao normal
    setTimeout(() => {
        elemento.style.transform = 'scale(1)';
    }, 200);
}

// Estilo para partículas de explosão
const styleExplosao = document.createElement('style');
styleExplosao.textContent = `
    .particula-explosao {
        position: absolute;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        animation: explodir 1s ease-out forwards;
        pointer-events: none;
    }
    
    @keyframes explodir {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--x), var(--y)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleExplosao);

// ===== ZOOM EM IMAGEM =====
function zoomImagem(elemento) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-imagem');
    const modalLegenda = document.getElementById('modal-legenda');
    const img = elemento.querySelector('img');
    
    modal.style.display = 'block';
    modalImg.src = img.src;
    
    const overlay = elemento.querySelector('.galeria-overlay');
    if (overlay) {
        modalLegenda.innerHTML = overlay.innerHTML;
    }
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

// Fecha modal com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        fecharModal();
    }
});

// ===== PULSAR ITEM =====
function pulsarItem(elemento) {
    elemento.classList.add('pulsar');
    setTimeout(() => {
        elemento.classList.remove('pulsar');
    }, 500);
    
    // Efeito de ripple
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    elemento.appendChild(ripple);
    setTimeout(() => {
        ripple.remove();
    }, 1000);
}

// Estilo para ripple
const styleRipple = document.createElement('style');
styleRipple.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: rippleAnim 1s linear;
        pointer-events: none;
    }
    
    @keyframes rippleAnim {
        to {
            transform: scale(10);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleRipple);

// ===== VIRAR CARD DE EQUIPE =====
function virarCardEquipe(elemento) {
    elemento.classList.toggle('virar');
}

// ===== ATIVAR EFEITO NEON =====
function ativarNeon(elemento) {
    elemento.classList.toggle('neon-ativo');
    
    // Toca sombra em todos os cards
    if (elemento.classList.contains('neon-ativo')) {
        const som = new Audio('data:audio/wav;base64,UklGRlwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAAA=');
        som.volume = 0.1;
        som.play().catch(() => {}); // Ignora erro se não puder tocar
    }
}

// ===== CHOVER CONFETE =====
function choverConfeitos(elemento) {
    for (let i = 0; i < 50; i++) {
        const confete = document.createElement('div');
        confete.className = 'confete';
        confete.style.left = Math.random() * 100 + '%';
        confete.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confete.style.animation = `cairConfete ${Math.random() * 3 + 2}s linear`;
        confete.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(confete);
        
        setTimeout(() => {
            confete.remove();
        }, 5000);
    }
}

// Estilo para confetes
const styleConfete = document.createElement('style');
styleConfete.textContent = `
    .confete {
        position: fixed;
        width: 10px;
        height: 20px;
        top: -20px;
        z-index: 9999;
        pointer-events: none;
    }
    
    @keyframes cairConfete {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(styleConfete);

// ===== BOTÃO VOLTAR AO TOPO =====
window.addEventListener('scroll', function() {
    const btn = document.getElementById('btnTopo');
    if (window.scrollY > 500) {
        btn.classList.add('visivel');
    } else {
        btn.classList.remove('visivel');
    }
});

function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== EFEITO DE DIGITAÇÃO =====
function efeitoDigitacao() {
    const elemento = document.querySelector('.titulo-principal span');
    if (!elemento) return;
    
    const texto = elemento.textContent;
    elemento.textContent = '';
    elemento.style.borderRight = '2px solid white';
    
    let i = 0;
    function digitar() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(digitar, 100);
        } else {
            elemento.style.borderRight = 'none';
        }
    }
    
    setTimeout(digitar, 1000);
}

// ===== PARALLAX COM MOUSE =====
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.card-flutuante, .tecnologia-card');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - cardCenterX) * 0.01;
        const deltaY = (e.clientY - cardCenterY) * 0.01;
        
        card.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });
});

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== CONTADOR DE VISUALIZAÇÕES =====
function atualizarContador() {
    let visitas = localStorage.getItem('visitas') || 0;
    visitas = parseInt(visitas) + 1;
    localStorage.setItem('visitas', visitas);
    
    const contador = document.createElement('div');
    contador.className = 'contador-visitas';
    contador.innerHTML = `👁️ Visitas: ${visitas}`;
    document.querySelector('.rodape').appendChild(contador);
}

// Estilo para contador
const styleContador = document.createElement('style');
styleContador.textContent = `
    .contador-visitas {
        margin-top: 20px;
        font-size: 0.9rem;
        opacity: 0.8;
    }
`;
document.head.appendChild(styleContador);

// ===== MENSAGEM DE BOAS-VINDAS COM EMOJI =====
function mensagemBoasVindas() {
    if (!sessionStorage.getItem('bemVindo')) {
        const msg = document.createElement('div');
        msg.className = 'mensagem-boas-vindas';
        msg.innerHTML = `
            <i class="fas fa-leaf"></i>
            <p>Bem-vindo ao futuro sustentável do Paraná!</p>
            <button onclick="this.parentElement.remove()">✕</button>
        `;
        document.body.appendChild(msg);
        
        sessionStorage.setItem('bemVindo', 'true');
        
        // Remove após 5 segundos
        setTimeout(() => {
            if (msg.parentElement) {
                msg.remove();
            }
        }, 5000);
    }
}

// Estilo para mensagem
const styleMsg = document.createElement('style');
styleMsg.textContent = `
    .mensagem-boas-vindas {
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #2196F3);
        color: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideInMsg 0.5s;
    }
    
    .mensagem-boas-vindas i {
        font-size: 2rem;
    }
    
    .mensagem-boas-vindas button {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0 5px;
    }
    
    @keyframes slideInMsg {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(styleMsg);

// ===== INICIALIZAR TUDO =====
window.addEventListener('load', function() {
    criarParticulas();
    efeitoDigitacao();
    atualizarContador();
    mensagemBoasVindas();
    
    // Animação de entrada dos elementos
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    document.querySelectorAll('.card-flutuante, .galeria-item, .timeline-item, .tecnologia-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s';
        observer.observe(el);
    });
});