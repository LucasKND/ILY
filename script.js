// Elementos DOM
const questionScreen = document.getElementById('questionScreen');
const letterScreen = document.getElementById('letterScreen');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const letterEnvelope = document.getElementById('letterEnvelope');
const letterContent = document.getElementById('letterContent');
const closeBtn = document.getElementById('closeBtn');
const attemptsCounter = document.getElementById('attemptsCounter');
const attemptCount = document.getElementById('attemptCount');
const sparklesContainer = document.getElementById('sparkles');
const catMikasa = document.getElementById('catMikasa');

// Elementos do modal de motivos
const questionBtn = document.getElementById('questionBtn');
const reasonsModal = document.getElementById('reasonsModal');
const reasonsQuestion = document.getElementById('reasonsQuestion');
const reasonsList = document.getElementById('reasonsList');
const wantKnowBtn = document.getElementById('wantKnowBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const backBtn = document.getElementById('backBtn');
const reasonsContent = document.getElementById('reasonsContent');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// Variáveis de controle
let escapeAttempts = 0;
const maxAttempts = 5;
let isEscaping = false;
let catClickCount = 0;
let reasonsGenerated = 0;
const totalReasons = 10000;

// Array de emojis para efeitos especiais
const loveEmojis = ['✨', '💖', '💕', '💝', '🌟', '💫', '❤️', '💗', '🦋', '🌺'];

// Templates para gerar motivos criativos
const reasonTemplates = [
    // Motivos sobre características físicas
    "Pelo jeito que você {ação} quando {situação}",
    "Por causa do seu sorriso que {descrição}",
    "Pelos seus olhos que {descrição}",
    "Pelo som da sua risada que {descrição}",
    "Pelo jeito que você me olha quando {situação}",
    
    // Motivos sobre personalidade
    "Por você ser {adjetivo} mesmo quando {situação}",
    "Pela sua forma única de {ação}",
    "Por você sempre {ação} quando eu {situação}",
    "Pela sua capacidade de {ação}",
    "Por você ser a pessoa que {descrição}",
    
    // Motivos sobre momentos juntos
    "Por aquele momento quando você {ação}",
    "Pela vez que você {ação} e eu {reação}",
    "Por todos os momentos que {descrição}",
    "Pela forma como você {ação} durante {situação}",
    
    // Motivos sobre sentimentos
    "Por você me fazer sentir {sentimento}",
    "Por despertar em mim {sentimento}",
    "Por me ensinar o que é {sentimento}",
    "Por você ser meu {substantivo}",
    
    // Motivos sobre futuro
    "Por querer {ação} com você para sempre",
    "Por sonhar em {ação} ao seu lado",
    "Por imaginar nosso futuro {descrição}",
    
    // Motivos únicos e específicos
    "Por você {ação} de um jeito que ninguém mais consegue",
    "Pelo jeito que você {ação} e faz meu coração {reação}",
    "Por ser a única pessoa que {ação}",
    
    // Motivos poéticos
    "Por você ser {metáfora}",
    "Por transformar {situação} em {resultado}",
    "Por ser a {metáfora} da minha vida"
];

const reasonWords = {
    ação: [
        "sorri", "ri", "me abraça", "me beija", "dança", "canta", "dorme", "acorda",
        "cozinha", "me surpreende", "me consola", "brinca", "me protege", "cuida de mim",
        "me escuta", "sonha", "me ama", "existe", "respira", "caminha", "corre",
        "estuda", "trabalha", "se dedica", "me apoia", "confia em mim", "me perdoa",
        "me entende", "me completa", "brilha", "ilumina minha vida", "me inspira"
    ],
    
    situação: [
        "estou triste", "preciso de você", "estamos juntos", "acordo de manhã",
        "está chovendo", "assistimos filmes", "estamos conversando", "estou nervoso",
        "temos problemas", "estamos felizes", "viajamos", "cozinhamos juntos",
        "caminhamos pela rua", "está frio", "está calor", "é noite", "é dia",
        "estamos abraçados", "dançamos", "rimos juntos", "planejamos o futuro"
    ],
    
    descrição: [
        "ilumina qualquer ambiente", "aquece meu coração", "me faz esquecer todos os problemas",
        "é mais bonito que o sol", "me dá paz", "é música para meus ouvidos",
        "me faz sentir em casa", "é pura magia", "me deixa sem palavras",
        "é como um abraço da alma", "me faz acreditar em milagres", "é meu lugar favorito",
        "me lembra que tudo vale a pena", "é como uma melodia perfeita",
        "me transporta para outro mundo", "é minha fonte de inspiração"
    ],
    
    adjetivo: [
        "carinhosa", "inteligente", "engraçada", "corajosa", "determinada", "sensível",
        "compreensiva", "paciente", "generosa", "sincera", "leal", "criativa",
        "independente", "forte", "doce", "gentil", "única", "especial", "perfeita",
        "linda", "maravilhosa", "incrível", "extraordinária", "surpreendente"
    ],
    
    sentimento: [
        "o amor mais puro", "felicidade completa", "paz interior", "segurança",
        "confiança", "gratidão infinita", "alegria", "esperança", "tranquilidade",
        "plenitude", "êxtase", "serenidade", "contentamento", "bem-estar",
        "harmonia", "satisfação", "realização", "completude"
    ],
    
    substantivo: [
        "porto seguro", "melhor amiga", "alma gêmea", "companheira", "inspiração",
        "razão de viver", "fonte de alegria", "tesouro", "presente de Deus",
        "maior amor", "sonho realizado", "destino", "sorte", "milagre",
        "anjo da guarda", "luz", "estrela", "sol", "universo"
    ],
    
    metáfora: [
        "a primavera que chegou na minha vida", "o sol que aquece meus dias",
        "a lua que ilumina minhas noites", "a estrela que guia meu caminho",
        "a música mais bonita que já ouvi", "o livro mais interessante que já li",
        "a obra de arte mais perfeita", "o poema mais belo já escrito",
        "a flor mais linda do jardim", "o diamante mais raro do mundo"
    ],
    
    reação: [
        "bate mais forte", "pula de alegria", "se enche de amor", "derrete",
        "vibra de felicidade", "sorri", "se acalma", "se emociona", "dispara",
        "para no tempo", "esquece o mundo", "se aquece", "se completa"
    ],
    
    resultado: [
        "momentos mágicos", "memórias especiais", "alegria pura", "amor verdadeiro",
        "felicidade eterna", "sonhos realizados", "milagres", "magia",
        "perfeição", "paraíso", "conto de fadas", "história de amor"
    ]
};

// Função para gerar um motivo aleatório
function generateReason(number) {
    const template = reasonTemplates[Math.floor(Math.random() * reasonTemplates.length)];
    let reason = template;
    
    // Substitui placeholders pelos valores aleatórios
    Object.keys(reasonWords).forEach(category => {
        const placeholder = `{${category}}`;
        if (reason.includes(placeholder)) {
            const randomWord = reasonWords[category][Math.floor(Math.random() * reasonWords[category].length)];
            reason = reason.replace(placeholder, randomWord);
        }
    });
    
    // Motivos especiais para números específicos
    if (number === 1) return "Por você existir e fazer minha vida ter sentido";
    if (number === 100) return "Por cada segundo que passamos juntos ser perfeito";
    if (number === 500) return "Por você ser a pessoa mais incrível que já conheci";
    if (number === 1000) return "Por mil e uma razões que descobri ao te amar";
    if (number === 2024) return "Por você ter chegado na minha vida no momento perfeito";
    if (number === 5000) return "Por cada batida do meu coração gritar seu nome";
    if (number === 7777) return "Por você ser meu número da sorte, meu tudo";
    if (number === 9999) return "Por já estarmos quase no fim e eu só querer mais";
    if (number === 10000) return "Por todos esses motivos e infinitos outros que ainda vou descobrir. EU TE AMO! 💖";
    
    return reason.charAt(0).toUpperCase() + reason.slice(1);
}

// Função para criar estrelinhas/sparkles
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
    
    // Posição aleatória próxima ao ponto especificado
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

// Função para mover o botão "Não" para posição aleatória
function moveNoButton() {
    if (isEscaping) return;
    
    isEscaping = true;
    escapeAttempts++;
    
    // Mostra o contador de tentativas
    attemptsCounter.style.display = 'block';
    attemptCount.textContent = escapeAttempts;
    
    // Adiciona animação de tremor
    noBtn.classList.add('shaking');
    
    // Se chegou ao máximo de tentativas, muda o texto
    if (escapeAttempts >= maxAttempts) {
        setTimeout(() => {
            noBtn.textContent = 'Quero sim! 💕';
            noBtn.classList.remove('shaking', 'escaping');
            noBtn.style.position = 'relative';
            noBtn.style.left = 'auto';
            noBtn.style.top = 'auto';
            noBtn.style.transform = 'none';
            isEscaping = false;
            
            // Remove o event listener de escape e adiciona o de abrir carta
            noBtn.removeEventListener('click', handleNoClick);
            noBtn.addEventListener('click', openLetter);
        }, 300);
        return;
    }
    
    // Calcula nova posição com distância maior e mais estratégica
    const questionContainer = document.querySelector('.question-container');
    const buttonsContainer = document.querySelector('.buttons-container');
    const containerRect = buttonsContainer.getBoundingClientRect();
    const btnWidth = 200; // largura aproximada do botão
    const btnHeight = 50;  // altura aproximada do botão
    
    // Define margens maiores para maior distância
    const margin = 40; // Aumentado de 20 para 40
    const safeWidth = containerRect.width - btnWidth - (margin * 2);
    const safeHeight = containerRect.height - btnHeight - (margin * 2);
    
    // Posições mais extremas e distantes
    const extremePositions = [
        { x: margin, y: margin }, // top-left extremo
        { x: safeWidth, y: margin }, // top-right extremo
        { x: margin, y: safeHeight }, // bottom-left extremo
        { x: safeWidth, y: safeHeight }, // bottom-right extremo
        { x: safeWidth * 0.8, y: margin }, // top-right meio
        { x: safeWidth * 0.2, y: safeHeight }, // bottom-left meio
        { x: margin, y: safeHeight * 0.3 }, // left-top
        { x: safeWidth, y: safeHeight * 0.7 }, // right-bottom
        // Posições extras para mais variação
        { x: safeWidth * 0.1, y: safeHeight * 0.1 },
        { x: safeWidth * 0.9, y: safeHeight * 0.9 },
        { x: safeWidth * 0.1, y: safeHeight * 0.9 },
        { x: safeWidth * 0.9, y: safeHeight * 0.1 },
    ];
    
    // Escolhe uma posição aleatória das posições mais extremas
    const randomPosition = extremePositions[Math.floor(Math.random() * extremePositions.length)];
    
    // Move o botão com efeito de "teleporte"
    setTimeout(() => {
        noBtn.classList.add('escaping');
        noBtn.style.position = 'absolute';
        noBtn.style.left = randomPosition.x + 'px';
        noBtn.style.top = randomPosition.y + 'px';
        noBtn.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)'; // Efeito mais dramático
        noBtn.classList.remove('shaking');
        
        // Permite novo escape após um tempo maior
        setTimeout(() => {
            isEscaping = false;
        }, 1200); // Aumentado de 800 para 1200
    }, 300);
    
    // Vibra o dispositivo
    vibrateDevice();
    
    // Cria efeitos especiais mais intensos
    const rect = noBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Mais efeitos especiais para indicar a "fuga"
    for (let i = 0; i < 6; i++) {
        setTimeout(() => createSparkle(centerX, centerY), i * 100);
    }
}

// Função para abrir a carta
function openLetter() {
    // Oculta a tela de pergunta
    questionScreen.style.animation = 'slideOut 0.5s ease-in forwards';
    
    setTimeout(() => {
        questionScreen.style.display = 'none';
        letterScreen.style.display = 'flex';
        
        // Vibra o dispositivo
        vibrateDevice();
        
        // Cria efeitos especiais de celebração
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createSparkle(x, y);
            }, i * 200);
        }
    }, 500);
}

// Função para abrir o envelope
function openEnvelope() {
    letterEnvelope.classList.add('opening');
    
    setTimeout(() => {
        letterEnvelope.style.display = 'none';
        letterContent.style.display = 'block';
        
        // Inicia a animação do gatinho
        startCatAnimation();
        
        // Vibra o dispositivo
        vibrateDevice();
        
        // Efeito de abertura da carta
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createSparkle(x, y);
            }, i * 150);
        }
    }, 800);
}

// Função para iniciar animação do gatinho
function startCatAnimation() {
    if (catMikasa) {
        catMikasa.style.display = 'block';
        catMikasa.style.animation = 'catWalk 15s linear infinite';
    }
}

// Função para interação com o gatinho
function handleCatClick() {
    catClickCount++;
    
    const catMessages = [
        "Miau! 🐱",
        "Mikasa aprova esta carta! 💕",
        "Purr purr... 😻",
        "Gatinha romântica! 🌹",
        "Miau de amor! 💖"
    ];
    
    const message = catMessages[Math.min(catClickCount - 1, catMessages.length - 1)];
    showCatMessage(message);
    
    // Efeito especial
    const rect = catMikasa.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Cria estrelinhas especiais do gatinho
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createCatSparkle(centerX, centerY);
        }, i * 100);
    }
    
    // Vibra o dispositivo
    vibrateDevice();
    
    // Faz o gatinho "pular" temporariamente
    catMikasa.style.animation = 'catJump 0.5s ease-out, catWalk 15s linear infinite 0.5s';
}

// Função para criar estrelinhas especiais do gatinho
function createCatSparkle(x, y) {
    const catEmojis = ['🐾', '💕', '🌟', '✨', '😻', '🐱'];
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = catEmojis[Math.floor(Math.random() * catEmojis.length)];
    
    sparkle.style.left = (x + Math.random() * 60 - 30) + 'px';
    sparkle.style.top = (y + Math.random() * 60 - 30) + 'px';
    
    sparklesContainer.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 2000);
}

// Função para mostrar mensagem do gatinho
function showCatMessage(message) {
    const catBubble = document.createElement('div');
    catBubble.style.cssText = `
        position: fixed;
        top: 15%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 153, 153, 0.95);
        color: white;
        padding: 10px 20px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(255, 107, 157, 0.3);
        animation: catBubbleAppear 0.5s ease-out;
        border: 2px solid var(--primary-color);
    `;
    catBubble.textContent = message;
    
    document.body.appendChild(catBubble);
    
    setTimeout(() => {
        catBubble.style.animation = 'catBubbleDisappear 0.5s ease-in forwards';
        setTimeout(() => {
            if (catBubble.parentNode) {
                catBubble.parentNode.removeChild(catBubble);
            }
        }, 500);
    }, 2500);
}

// Funções do modal de motivos
function openReasonsModal() {
    reasonsModal.style.display = 'flex';
    reasonsQuestion.style.display = 'block';
    reasonsList.style.display = 'none';
    
    // Efeitos especiais
    vibrateDevice();
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createSparkle(x, y);
        }, i * 100);
    }
}

function closeReasonsModal() {
    reasonsModal.style.animation = 'modalDisappear 0.5s ease-in forwards';
    setTimeout(() => {
        reasonsModal.style.display = 'none';
        reasonsModal.style.animation = '';
        resetReasonsList();
    }, 500);
}

function showReasonsList() {
    reasonsQuestion.style.display = 'none';
    reasonsList.style.display = 'block';
    reasonsGenerated = 0;
    reasonsContent.innerHTML = '';
    
    // Inicia a geração dos motivos
    generateReasonsGradually();
}

function generateReasonsGradually() {
    const batchSize = 20; // Gera 20 motivos por vez
    const delay = 100; // Delay entre cada motivo
    
    function generateBatch() {
        for (let i = 0; i < batchSize && reasonsGenerated < totalReasons; i++) {
            reasonsGenerated++;
            
            setTimeout(() => {
                const reasonElement = document.createElement('div');
                reasonElement.className = 'reason-item';
                reasonElement.style.animationDelay = `${i * 0.05}s`;
                
                reasonElement.innerHTML = `
                    <div class="reason-number">Motivo ${reasonsGenerated}:</div>
                    <div class="reason-text">${generateReason(reasonsGenerated)}</div>
                `;
                
                reasonsContent.appendChild(reasonElement);
                
                // Atualiza barra de progresso
                const progress = (reasonsGenerated / totalReasons) * 100;
                progressFill.style.width = `${progress}%`;
                progressText.textContent = `Carregando motivos... ${reasonsGenerated}/${totalReasons}`;
                
                // Scroll automático para mostrar os novos motivos
                if (reasonsGenerated % 5 === 0) {
                    reasonElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                
                // Efeito especial a cada 100 motivos
                if (reasonsGenerated % 100 === 0) {
                    createCelebrationEffect();
                }
                
                // Quando terminar
                if (reasonsGenerated === totalReasons) {
                    progressText.textContent = `💖 Todos os ${totalReasons} motivos carregados! 💖`;
                    createFinalCelebration();
                }
            }, i * delay);
        }
        
        // Continua gerando se ainda não terminou
        if (reasonsGenerated < totalReasons) {
            setTimeout(generateBatch, batchSize * delay + 500);
        }
    }
    
    generateBatch();
}

function createCelebrationEffect() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createSparkle(x, y);
        }, i * 50);
    }
    vibrateDevice();
}

function createFinalCelebration() {
    // Celebração épica para o final
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createSparkle(x, y);
        }, i * 100);
    }
    
    // Vibração especial
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }
}

function resetReasonsList() {
    reasonsGenerated = 0;
    reasonsContent.innerHTML = '';
    progressFill.style.width = '0%';
    progressText.textContent = 'Carregando motivos... 0/10000';
}

function backToQuestion() {
    reasonsList.style.display = 'none';
    reasonsQuestion.style.display = 'block';
    resetReasonsList();
}

// Função para fechar a carta
function closeLetter() {
    letterContent.style.animation = 'letterClose 0.5s ease-in forwards';
    
    // Para a animação do gatinho
    if (catMikasa) {
        catMikasa.style.display = 'none';
        catMikasa.style.animation = '';
    }
    
    setTimeout(() => {
        letterScreen.style.display = 'none';
        letterContent.style.animation = '';
        letterContent.style.display = 'none';
        letterEnvelope.style.display = 'block';
        letterEnvelope.classList.remove('opening');
        questionScreen.style.display = 'flex';
        questionScreen.style.animation = 'slideIn 0.5s ease-out forwards';
        
        // Reset do contador de cliques do gato
        catClickCount = 0;
    }, 500);
}

// Função para lidar com clique no botão "Não"
function handleNoClick(e) {
    e.preventDefault();
    moveNoButton();
}

// Função para detectar proximidade do cursor (hover avançado)
function handleNoHover(e) {
    if (escapeAttempts >= maxAttempts || isEscaping) return;
    
    // 30% de chance de fugir só com o hover (proximidade)
    if (Math.random() < 0.3) {
        moveNoButton();
    }
}

// Função para adicionar efeito de "nervosismo" no botão
function addNervousEffect() {
    if (escapeAttempts < maxAttempts && !isEscaping) {
        noBtn.style.animation = 'nervousShake 0.5s ease-in-out infinite';
    }
}

// Função para remover efeito de nervosismo
function removeNervousEffect() {
    noBtn.style.animation = '';
}

// Event Listeners
yesBtn.addEventListener('click', openLetter);
noBtn.addEventListener('click', handleNoClick);
noBtn.addEventListener('mouseenter', addNervousEffect);
noBtn.addEventListener('mouseleave', removeNervousEffect);
noBtn.addEventListener('mouseover', handleNoHover);
letterEnvelope.addEventListener('click', openEnvelope);
closeBtn.addEventListener('click', closeLetter);

// Event listeners do modal de motivos
questionBtn.addEventListener('click', openReasonsModal);
closeModalBtn.addEventListener('click', closeReasonsModal);
wantKnowBtn.addEventListener('click', showReasonsList);
backBtn.addEventListener('click', backToQuestion);

// Event listener para o gatinho
if (catMikasa) {
    catMikasa.addEventListener('click', handleCatClick);
    catMikasa.style.cursor = 'pointer';
}

// Adiciona animações CSS dinamicamente
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        to {
            opacity: 0;
            transform: translateY(-50px) scale(0.9);
        }
    }
    
    @keyframes letterClose {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    @keyframes catJump {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
    
    @keyframes catBubbleAppear {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0) scale(1);
        }
    }
    
    @keyframes catBubbleDisappear {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0) scale(1);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px) scale(0.8);
        }
    }
    
    @keyframes nervousShake {
        0%, 100% {
            transform: translateX(0) scale(1);
        }
        25% {
            transform: translateX(-2px) scale(1.02);
        }
        75% {
            transform: translateX(2px) scale(0.98);
        }
    }
    
    @keyframes modalDisappear {
        from {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        to {
            opacity: 0;
            transform: scale(0.8) translateY(50px);
        }
    }
`;
document.head.appendChild(additionalStyles);

// Função para criar corações flutuantes ocasionais
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.cssText = `
        position: fixed;
        pointer-events: none;
        font-size: 1.5rem;
        opacity: 0.7;
        z-index: 50;
        animation: floatUpAndFade 6s linear forwards;
    `;
    
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 6000);
}

// Adiciona animação para corações flutuantes
const floatHeartStyle = document.createElement('style');
floatHeartStyle.textContent = `
    @keyframes floatUpAndFade {
        0% {
            opacity: 0.7;
            transform: translateY(0) rotate(0deg);
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
        }
    }
`;
document.head.appendChild(floatHeartStyle);

// Cria corações flutuantes periodicamente
setInterval(createFloatingHeart, 4000);

// Função para detectar dispositivos móveis
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Ajustes para dispositivos móveis
if (isMobile()) {
    // Adiciona suporte a gestos touch
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', e => {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', e => {
        touchEndY = e.changedTouches[0].screenY;
        
        // Swipe up - adiciona corações extras
        if (touchEndY < touchStartY - 50) {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => createFloatingHeart(), i * 200);
            }
        }
    });
}

// Efeito de parallax suave nos corações de fundo
window.addEventListener('scroll', () => {
    const hearts = document.querySelectorAll('.hearts-background .heart');
    hearts.forEach((heart, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(window.pageYOffset * speed);
        heart.style.transform = `rotate(-45deg) translateY(${yPos}px)`;
    });
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Adiciona uma pequena animação de entrada
    setTimeout(() => {
        const questionContainer = document.querySelector('.question-container');
        if (questionContainer) {
            questionContainer.style.animation = 'slideIn 0.8s ease-out';
        }
    }, 100);
    
    // Log de inicialização
    console.log('💖 Página romântica carregada com sucesso! 💖');
    console.log('🎯 Funcionalidades ativas:');
    console.log('   - Botão "Não" que foge');
    console.log('   - Carta interativa');
    console.log('   - Efeitos especiais');
    console.log('   - Responsividade mobile');
});

// Função para resetar o jogo (função extra para debugging)
function resetGame() {
    escapeAttempts = 0;
    isEscaping = false;
    noBtn.textContent = 'Não quero 😔';
    noBtn.classList.remove('escaping', 'shaking');
    noBtn.style.position = 'relative';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
    noBtn.style.transform = 'none';
    attemptsCounter.style.display = 'none';
    
    // Restaura event listeners
    noBtn.removeEventListener('click', openLetter);
    noBtn.addEventListener('click', handleNoClick);
    
    // Volta para tela inicial
    letterScreen.style.display = 'none';
    letterContent.style.display = 'none';
    letterEnvelope.style.display = 'block';
    letterEnvelope.classList.remove('opening');
    questionScreen.style.display = 'flex';
}

// Torna a função reset disponível globalmente (apenas para debugging)
window.resetGame = resetGame;
