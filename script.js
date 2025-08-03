// Elementos DOM
const heartButton = document.getElementById('heartButton');
const sparklesContainer = document.getElementById('sparkles');

// Array de emojis para efeitos especiais
const loveEmojis = ['✨', '💖', '💕', '💝', '🌟', '💫', '❤️', '💗'];

// Função para criar estrelinhas/sparkles
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
    
    // Posição aleatória próxima ao clique
    sparkle.style.left = (x + Math.random() * 60 - 30) + 'px';
    sparkle.style.top = (y + Math.random() * 60 - 30) + 'px';
    
    sparklesContainer.appendChild(sparkle);
    
    // Remove o elemento após a animação
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 2000);
}

// Função para vibrar o dispositivo (se suportado)
function vibrateDevice() {
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

// Função para mostrar mensagem especial
function showSpecialMessage() {
    const messages = [
        "Você é meu mundo! 💖",
        "Te amo mais a cada dia! ✨",
        "Você faz meu coração sorrir! 💕",
        "Minha vida é melhor com você! 🌟",
        "Você é meu sonho realizado! 💗"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Cria uma notificação temporária
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ff6b9d, #ff8fb1);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1000;
        box-shadow: 0 8px 25px rgba(255, 107, 157, 0.3);
        animation: slideDown 0.5s ease-out;
    `;
    notification.textContent = randomMessage;
    
    document.body.appendChild(notification);
    
    // Remove a notificação após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Event listener para o botão do coração
heartButton.addEventListener('click', function(e) {
    const rect = heartButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    // Cria múltiplas estrelinhas
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createSparkle(x, y), i * 100);
    }
    
    // Vibra o dispositivo
    vibrateDevice();
    
    // Mostra mensagem especial
    showSpecialMessage();
    
    // Efeito de pulso no botão
    heartButton.style.animation = 'none';
    setTimeout(() => {
        heartButton.style.animation = '';
    }, 10);
});

// Adiciona animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Efeito de partículas de corações no fundo (opcional)
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        pointer-events: none;
        font-size: 1.5rem;
        opacity: 0.6;
        z-index: 1;
        animation: floatUp 4s linear forwards;
    `;
    
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 4000);
}

// Adiciona animação para corações flutuantes
const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatStyle);

// Cria corações flutuantes periodicamente
setInterval(createFloatingHeart, 3000);

// Efeito de parallax suave nos corações de fundo
window.addEventListener('scroll', () => {
    const hearts = document.querySelectorAll('.hearts-background .heart');
    hearts.forEach((heart, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(window.pageYOffset * speed);
        heart.style.transform = `rotate(-45deg) translateY(${yPos}px)`;
    });
});

// Adiciona suporte a gestos touch para dispositivos móveis
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', e => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', e => {
    touchEndY = e.changedTouches[0].screenY;
    handleGesture();
});

function handleGesture() {
    if (touchEndY < touchStartY - 50) {
        // Swipe up - adiciona corações extras
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createFloatingHeart(), i * 200);
        }
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Adiciona uma pequena animação de entrada para os elementos
    const elements = document.querySelectorAll('.content > *');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease-out';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

console.log('💖 Página de amor carregada com sucesso! 💖');
