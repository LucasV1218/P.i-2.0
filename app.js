// Importa as funções de manipulação de dados do arquivo data.js
import { getFilteredProducts, deleteProductById } from './data.js';

// ── Router ──
// Função para navegar entre as páginas
function navigate(page) {
    // Remove a classe 'active' de todas as páginas
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Seleciona a página de destino e adiciona a classe 'active'
    const target = document.getElementById('page-' + page);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Rola para o topo da página
    }

    // Atualiza os links de navegação para refletir a página ativa
    document.querySelectorAll('.nav-links a').forEach(a => 
        a.classList.toggle('active', a.dataset.page === page)
    );

    // Inicializa o efeito de fade-in
    setTimeout(initFi, 60);

    // Executa ações específicas para determinadas páginas
    if (page === 'dashboard') buildChart(); // Constrói o gráfico no dashboard
    if (page === 'business') {
        renderProducts(); // Renderiza os produtos
        renderStore();    // Renderiza a loja
        renderSales();    // Renderiza as vendas
    }
}

// ── Navegação interna por abas na página de negócio ──
// Função para alternar entre as abas (Cadastro do negócio / Pré-visualizar loja)
function showSysTab(tab) {
    // Remove a classe 'active' de todas as visualizações
    document.querySelectorAll('.sys-view').forEach(v => v.classList.remove('active'));

    // Adiciona a classe 'active' à aba selecionada
    document.getElementById('sys-' + tab).classList.add('active');

    // Atualiza os botões de aba para refletir a aba ativa
    document.querySelectorAll('.sys-tab').forEach(t => 
        t.classList.toggle('active', t.dataset.tab === tab)
    );

    // Se a aba for "loja", renderiza a loja
    if (tab === 'loja') renderStore();
}

// Atalho para abrir a página de negócio na aba de Cadastro
function abrirSistema() {
    navigate('business'); // Navega para a página de negócio
    showSysTab('cadastro'); // Mostra a aba de Cadastro
}

// ── Fade-in ──
// Variável para armazenar o observador de interseção
let observer;

// Função para inicializar o efeito de fade-in
function initFi() {
    if (observer) observer.disconnect(); // Desconecta o observador anterior, se existir

    // Cria um novo observador de interseção
    observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add('v'); // Adiciona a classe 'v' quando o elemento entra na viewport
        });
    }, { threshold: 0.07 });

    // Aplica o efeito de fade-in aos elementos visíveis na página ativa
    document.querySelectorAll('.page.active .fi').forEach((el) => {
        el.classList.remove('v'); // Remove a classe 'v' inicialmente
        const siblings = [...el.parentElement.querySelectorAll(':scope > .fi')];
        el.style.transitionDelay = `${siblings.indexOf(el) * 0.065}s`; // Define o atraso da transição com base na ordem
        observer.observe(el); // Observa o elemento
    });
}

// ── Seleção de segmento (categorias clicáveis) ──
// Função para selecionar um segmento
function selectSegment(btn) {
    // Remove a classe 'picked' de todos os segmentos
    document.querySelectorAll('#segment-grid .segment-chip').forEach(c => c.classList.remove('picked'));

    // Adiciona a classe 'picked' ao botão selecionado
    btn.classList.add('picked');

    // Atualiza o valor do campo oculto com o segmento selecionado
    document.getElementById('biz-segment').value = btn.dataset.seg;
}

// ── Seleção de categoria do produto ──
// Função para selecionar uma categoria de produto
function selectProdCat(btn) {
    // Remove a classe 'picked' de todas as categorias
    document.querySelectorAll('#cat-grid .segment-chip').forEach(c => c.classList.remove('picked'));

    // Adiciona a classe 'picked' ao botão selecionado
    btn.classList.add('picked');

    // Atualiza o valor do campo oculto com a categoria selecionada
    document.getElementById('prod-cat').value = btn.dataset.cat;
}

// ── Helpers de validação ──
// Função para remover todos os caracteres não numéricos de uma string
function onlyDigits(str) {
    return (str || '').replace(/\D/g, '');
}

// Função para exibir uma mensagem de erro
function showError(id, text) {
    const el = document.getElementById(id); // Seleciona o elemento pelo ID
    if (!el) return; // Retorna se o elemento não existir
    el.textContent = text; // Define o texto do erro
    el.style.display = 'block'; // Exibe o elemento
    setTimeout(() => el.style.display = 'none', 3200); // Esconde o elemento após 3,2 segundos
}

// ── Cadastro do negócio ──
// Função para cadastrar um negócio
function registerBusiness() {
    // Obtém os valores dos campos de entrada
    const owner = document.getElementById('biz-owner').value.trim();
    const bizName = document.getElementById('biz-name').value.trim();
    const phoneRaw = document.getElementById('biz-phone').value.trim();
    const phone = onlyDigits(phoneRaw);
    const segment = document.getElementById('biz-segment').value.trim();

    // Valida os campos obrigatórios
    if (!owner || !bizName) {
        showError('biz-error', 'Preencha o nome do responsável e o nome do negócio.');
        return;
    }
    if (phone.length !== 9) {
        showError('biz-error', 'O WhatsApp deve conter exatamente 9 dígitos.');
        return;
    }
    if (!segment) {
        showError('biz-error', 'Selecione um segmento para o negócio.');
        return;
    }

    // Atualiza os elementos da interface com os dados do negócio
    document.getElementById('biz-active-name').textContent = bizName;
    document.getElementById('biz-active-owner').textContent = 'Responsável: ' + owner;
    document.getElementById('biz-active-phone').textContent = phone;
    document.getElementById('biz-active-segment').textContent = segment;
    document.getElementById('biz-empty').style.display = 'none';
    document.getElementById('biz-active').style.display = 'block';

    // Exibe uma mensagem de sucesso temporária
    const msg = document.getElementById('biz-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
}

// ── Cadastro do cliente ──
// Função para cadastrar um cliente
function registerClient() {
    // Obtém os valores dos campos de entrada
    const name = document.getElementById('cli-name').value.trim();
    const phoneRaw = document.getElementById('cli-phone').value.trim();
    const phone = onlyDigits(phoneRaw);

    // Valida os campos obrigatórios
    if (!name) {
        showError('cli-error', 'Informe seu nome.');
        return;
    }
    if (phone.length !== 9) {
        showError('cli-error', 'O telefone deve conter exatamente 9 dígitos.');
        return;
    }

    // Exibe uma mensagem de sucesso temporária
    const msg = document.getElementById('cli-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
}

// ── Produtos + Estoque ──
// Lista de produtos inicializada como vazia
let products = [];

// Função para adicionar um produto
function addProduct() {
    // Obtém os valores dos campos de entrada
    const name = document.getElementById('prod-name').value.trim();
    const price = parseFloat(document.getElementById('prod-price').value);
    const qty = parseInt(document.getElementById('prod-qty').value, 10);
    const cat = document.getElementById('prod-cat').value.trim();

    // Valida os campos obrigatórios
    if (!name) {
        showError('form-error', 'Informe o nome do produto.');
        return;
    }
    if (isNaN(price) || price < 0) {
        showError('form-error', 'Informe um preço válido.');
        return;
    }
    if (isNaN(qty) || qty <= 0) {
        showError('form-error', 'O estoque não pode ser negativo nem começar zerado — informe ao menos 1 unidade.');
        return;
    }
    if (!cat) {
        showError('form-error', 'Selecione uma categoria para o produto.');
        return;
    }

    // Adiciona o produto à lista de produtos
    products.push({ id: Date.now(), name, price, qty, cat });

    // Atualiza a interface com os produtos
    renderProducts();
    renderStore();

    // Limpa os campos de entrada
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-qty').value = '';
    document.getElementById('prod-cat').value = '';
    document.querySelectorAll('#cat-grid .segment-chip').forEach(c => c.classList.remove('picked'));

    // Exibe uma mensagem de sucesso temporária
    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
}

// Função para deletar um produto
function deleteProduct(id) {
    // Remove o produto da lista usando a função importada
    products = deleteProductById(products, id);
}