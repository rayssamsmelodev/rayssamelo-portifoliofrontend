// ====================================================================
// ARQUIVO: conversor.js - FINAL (API e Fluxo de Controle)
// ====================================================================

let exchangeRate = 0; 
let lastFetchDate = 'N/A';

// Taxas fixas (fallback)
const TAXAS_FIXAS = {
    'BRL': { 'USD': 0.1887, 'EUR': 0.1736, 'BRL': 1.00 },
    'USD': { 'BRL': 5.30, 'EUR': 0.92, 'USD': 1.00 },
    'EUR': { 'BRL': 5.75, 'USD': 1.08, 'EUR': 1.00 }
};

// Referências dos Elementos HTML
const form = document.getElementById('converter-form');
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const resultDisplay = document.getElementById('result-display');
const rateDisplay = document.getElementById('conversion-rate-display');
const swapButton = document.getElementById('swap-button');
const moedas = { 'BRL': 'R$', 'USD': 'US$', 'EUR': '€' };
const API_BASE_URL = "https://api.exchangerate-api.com/v4/latest/";


// 2. FUNÇÃO ASSÍNCRONA para buscar a cotação
const fetchRate = async (from, to) => {
    rateDisplay.textContent = `Buscando cotação ${from} para ${to}...`;
    
    try {
        const response = await fetch(`${API_BASE_URL}${from}`);
        const data = await response.json();

        if (data.rates && data.rates[to]) {
            exchangeRate = data.rates[to];
            lastFetchDate = data.date;
            rateDisplay.textContent = `1 ${from} = ${exchangeRate.toFixed(4)} ${to} (Atualizado em: ${lastFetchDate})`;
        } else {
            throw new Error("Taxa de câmbio não encontrada.");
        }
    } catch (error) {
        // Fallback: usar valor fixo em caso de falha de API
        console.error("Erro ao buscar API:", error);
        rateDisplay.textContent = `ERRO: Falha ao carregar API. Usando Taxa Fixa de ${from} para ${to}.`;
        exchangeRate = TAXAS_FIXAS[from][to] || 1; 
    }
};

// 3. FUNÇÃO PRINCIPAL DE CONVERSÃO
const convertCurrency = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        resultDisplay.textContent = "Insira um valor válido.";
        return;
    }
    
    const result = amount * exchangeRate;
    resultDisplay.textContent = `${amount.toFixed(2)} ${from} = ${result.toFixed(2)} ${to}`;
};

// 4. FUNÇÃO DE TROCA
const swapCurrencies = () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    // Busca a nova taxa e converte
    fetchRate(fromCurrency.value, toCurrency.value).then(() => {
        convertCurrency({ preventDefault: () => {} });
    });
};


// 5. INICIALIZAÇÃO E LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa a taxa DE BRL PARA USD
    fetchRate(fromCurrency.value, toCurrency.value);
    
    // Listeners que disparam a conversão
    form.addEventListener('submit', convertCurrency);
    amountInput.addEventListener('input', convertCurrency);
    fromCurrency.addEventListener('change', () => fetchRate(fromCurrency.value, toCurrency.value));
    toCurrency.addEventListener('change', () => fetchRate(fromCurrency.value, toCurrency.value));

    // Listener para o botão de troca
    swapButton.addEventListener('click', swapCurrencies);
});