// ====================================================================
// ARQUIVO: imoveis.js - Lógica Isolada e Final para a Página de Imóveis
// ====================================================================

// 1. Base de Dados Fictícia
const baseDeImoveis = [
    { id: 1, titulo: 'Apartamento Ed. Splendor', bairro: 'Ponta Verde', tipo: 'pronto', quartos: 3, preco: 850000, imagem: 'assets/imovel-1.jpg' },
    { id: 2, titulo: 'Casa em Condomínio', bairro: 'Jatiúca', tipo: 'pronto', quartos: 4, preco: 1200000, imagem: 'assets/imovel-2.jpg' },
    { id: 3, titulo: 'Lançamento Beira-Mar', bairro: 'Pajuçara', tipo: 'lancamento', quartos: 2, preco: 650000, imagem: 'assets/imovel-3.jpg' },
    { id: 4, titulo: 'Cobertura Vista Mar', bairro: 'Ponta Verde', tipo: 'pronto', quartos: 4, preco: 1500000, imagem: 'assets/imovel-4.jpg' },
    { id: 5, titulo: 'Apartamento em Cruz das Almas', bairro: 'Cruz das Almas', tipo: 'pronto', quartos: 2, preco: 450000, imagem: 'assets/imovel-5.jpg' }
];

// 2. FUNÇÃO PARA POPULAR OS FILTROS DINAMICAMENTE
// CRÍTICO: Esta função lê a base de dados e cria as opções dos filtros
const popularFiltros = () => {
    const filtroBairro = document.getElementById('filtro-bairro');
    const filtroTipo = document.getElementById('filtro-tipo');

    // Usamos um Set para pegar valores únicos e evitar repetição
    const bairrosUnicos = [...new Set(baseDeImoveis.map(imovel => imovel.bairro))];
    const tiposUnicos = {
        'pronto': 'Imóveis Prontos',
        'lancamento': 'Lançamento'
    };

    bairrosUnicos.forEach(bairro => {
        const option = document.createElement('option');
        option.value = bairro;
        option.textContent = bairro;
        filtroBairro.appendChild(option);
    });

    for (const [valor, texto] of Object.entries(tiposUnicos)) {
        const option = document.createElement('option');
        option.value = valor;
        option.textContent = texto;
        filtroTipo.appendChild(option);
    }
};

// 3. Funções Auxiliares
const formatarParaReais = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// 4. Função Principal para Renderizar os Cards
const renderizarCards = (imoveis) => {
    const grid = document.getElementById('imoveis-grid');
    grid.innerHTML = ''; // Limpa os resultados anteriores

    if (imoveis.length === 0) {
        grid.innerHTML = '<p class="sem-resultados">Nenhum imóvel encontrado com os filtros selecionados.</p>';
        return;
    }

    imoveis.forEach(imovel => {
        const card = `
            <div class="card-imovel">
                <div class="card-imagem-placeholder" style="background-image: url('${imovel.imagem}')">
                    ${!imovel.imagem ? 'IMAGEM INDISPONÍVEL' : ''}
                </div>
                <div class="card-info">
                    <p class="card-descricao">
                        <strong>${imovel.titulo}</strong><br>
                        Bairro: ${imovel.bairro}, ${imovel.quartos} quartos.<br>
                        Preço: ${formatarParaReais(imovel.preco)}
                    </p>
                    <a href="#" class="btn-detalhes">VER DETALHES</a>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
};

// 5. Lógica de Filtro
const filtrarImoveis = (evento) => {
    evento.preventDefault(); // Impede que a página recarregue ao clicar em "FILTRAR"

    const bairro = document.getElementById('filtro-bairro').value;
    const valorMinText = document.getElementById('filtro-valor-min').value;
    const valorMaxText = document.getElementById('filtro-valor-max').value;
    const tipo = document.getElementById('filtro-tipo').value;
    
    // Converte os valores de texto para número, tratando o campo vazio
    const valorMin = valorMinText ? parseFloat(valorMinText.replace(/\D/g, '')) : 0;
    const valorMax = valorMaxText ? parseFloat(valorMaxText.replace(/\D/g, '')) : Infinity;

    const imoveisFiltrados = baseDeImoveis.filter(imovel => {
        const passaNoBairro = !bairro || imovel.bairro === bairro;
        const passaNoValor = imovel.preco >= valorMin && imovel.preco <= valorMax;
        const passaNoTipo = !tipo || imovel.tipo === tipo;
        return passaNoBairro && passaNoValor && passaNoTipo;
    });

    renderizarCards(imoveisFiltrados);
};

// 6. Inicialização da Página
document.addEventListener('DOMContentLoaded', () => {
    popularFiltros(); // CRÍTICO: Chama a função para preencher os filtros
    renderizarCards(baseDeImoveis); // Exibe todos os imóveis ao carregar
    
    const form = document.getElementById('imoveis-form');
    form.addEventListener('submit', filtrarImoveis);
});