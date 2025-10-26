// ====================================================================
// ARQUIVO: versiculos.js - VERSÃO FINAL
// Lógica para o Versículo Diário e Frases Geradas
// ====================================================================
// --- BASE DE DADOS ---
const versiculosBiblicos = [
    "Tudo posso naquele que me fortalece. (Filipenses 4:13)",
    "O Senhor é o meu pastor; nada me faltará. (Salmos 23:1)",
    "Alegrem-se na esperança, sejam pacientes na tribulação. (Romanos 12:12)",
    "O amor é paciente, o amor é bondoso. (1 Coríntios 13:4)",
    "Não vos preocupeis com o dia de amanhã. (Mateus 6:34)",
    "Eu sou o caminho, a verdade e a vida. (João 14:6)",
];
const frasesSantaTeresinha = [
    "Minha vocação é o Amor!",
    "Quero passar meu céu fazendo o bem na terra.",
    "A santidade consiste em fazer as coisas comuns com um amor extraordinário.",
];
const frasesCarloAcutis = [
    "A Eucaristia é a minha autoestrada para o céu.",
    "Não eu, mas Deus.",
    "Todos nascem como originais, mas muitos morrem como fotocópias.",
];
const frasesNossaSenhora = [
    "Fazei tudo o que Ele vos disser.",
    "O meu espírito exulta de alegria em Deus, meu Salvador.",
    "Eis aqui a serva do Senhor.",
];
// --- FUNÇÕES ---
function exibirVersiculoDoDia() {
    const hoje = new Date();
    const diaDoAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const indice = diaDoAno % versiculosBiblicos.length;
    const versiculo = versiculosBiblicos[indice];
    
    const container = document.getElementById('daily-verse-container');
    if (container) {
        container.textContent = `"${versiculo}"`;
    }
}
function gerarFrase(santo) {
    let frases;
    let display;
    
    if (santo === 'carlo') {
        frases = frasesCarloAcutis;
        display = document.getElementById('quote-display-carlo');
    } else if (santo === 'teresinha') {
        frases = frasesSantaTeresinha;
        display = document.getElementById('quote-display-teresinha');
    } else if (santo === 'nossa-senhora') {
        frases = frasesNossaSenhora;
        display = document.getElementById('quote-display-nossa-senhora');
    }
    
    if (frases && display) {
        const indiceAleatorio = Math.floor(Math.random() * frases.length);
        display.textContent = `"${frases[indiceAleatorio]}"`;
    }
}

// --- INICIALIZAÇÃO E EVENTOS ---
document.addEventListener('DOMContentLoaded', () => {
    exibirVersiculoDoDia();

    const btnCarlo = document.getElementById('btn-carlo');
    const btnTeresinha = document.getElementById('btn-teresinha');
    const btnNossaSenhora = document.getElementById('btn-nossa-senhora');

    if (btnCarlo) btnCarlo.addEventListener('click', () => gerarFrase('carlo'));
    if (btnTeresinha) btnTeresinha.addEventListener('click', () => gerarFrase('teresinha'));
    if (btnNossaSenhora) btnNossaSenhora.addEventListener('click', () => gerarFrase('nossa-senhora'));
});