
import { getFilteredProducts, deleteProductById } from './data.js';

// ── Router ──
function navigate(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) { target.classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); }
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
    setTimeout(initFi, 60);
    if (page === 'dashboard') buildChart();
    if (page === 'business') { renderProducts(); renderStore(); renderSales(); }
  }

  // ── Página de negócio: navegação interna por abas (Cadastro do negócio / Pré-visualizar loja) ──
  function showSysTab(tab) {
    document.querySelectorAll('.sys-view').forEach(v => v.classList.remove('active'));
    document.getElementById('sys-' + tab).classList.add('active');
    document.querySelectorAll('.sys-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    if (tab === 'loja') renderStore();
  }

  // Atalho: "Comece seu negócio" -> abre a página de negócio, na aba de Cadastro
  function abrirSistema() {
    navigate('business');
    showSysTab('cadastro');
  }

  // ── Fade-in ──
  let observer;
  function initFi() {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('v'); });
    }, { threshold: 0.07 });
    document.querySelectorAll('.page.active .fi').forEach((el) => {
      el.classList.remove('v');
      const siblings = [...el.parentElement.querySelectorAll(':scope > .fi')];
      el.style.transitionDelay = `${siblings.indexOf(el) * 0.065}s`;
      observer.observe(el);
    });
  }

  // ── Seleção de segmento (categorias clicáveis) ──
  function selectSegment(btn) {
    document.querySelectorAll('#segment-grid .segment-chip').forEach(c => c.classList.remove('picked'));
    btn.classList.add('picked');
    document.getElementById('biz-segment').value = btn.dataset.seg;
  }

  // ── Seleção de categoria do produto (chips com scroll) ──
  function selectProdCat(btn) {
    document.querySelectorAll('#cat-grid .segment-chip').forEach(c => c.classList.remove('picked'));
    btn.classList.add('picked');
    document.getElementById('prod-cat').value = btn.dataset.cat;
  }

  // ── Helpers de validação ──
  function onlyDigits(str) {
    return (str || '').replace(/\D/g, '');
  }
  function showError(id, text) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 3200);
  }

  // ── Cadastro do negócio (microempreendedor) ──
  function registerBusiness() {
    const owner    = document.getElementById('biz-owner').value.trim();
    const bizName  = document.getElementById('biz-name').value.trim();
    const phoneRaw = document.getElementById('biz-phone').value.trim();
    const phone    = onlyDigits(phoneRaw);
    const segment  = document.getElementById('biz-segment').value.trim();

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

    document.getElementById('biz-active-name').textContent = bizName;
    document.getElementById('biz-active-owner').textContent = 'Responsável: ' + owner;
    document.getElementById('biz-active-phone').textContent = phone;
    document.getElementById('biz-active-segment').textContent = segment;
    document.getElementById('biz-empty').style.display = 'none';
    document.getElementById('biz-active').style.display = 'block';
    const msg = document.getElementById('biz-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Cadastro do cliente (nome + telefone) ──
  function registerClient() {
    const name     = document.getElementById('cli-name').value.trim();
    const phoneRaw = document.getElementById('cli-phone').value.trim();
    const phone    = onlyDigits(phoneRaw);

    if (!name) {
      showError('cli-error', 'Informe seu nome.');
      return;
    }
    if (phone.length !== 9) {
      showError('cli-error', 'O telefone deve conter exatamente 9 dígitos.');
      return;
    }

    const msg = document.getElementById('cli-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Produtos + Estoque (área do microempreendedor) ──
  let products = [];
  function addProduct() {
    const name  = document.getElementById('prod-name').value.trim();
    const price = parseFloat(document.getElementById('prod-price').value);
    const qty   = parseInt(document.getElementById('prod-qty').value, 10);
    const cat   = document.getElementById('prod-cat').value.trim();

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

    products.push({ id: Date.now(), name, price, qty, cat });
    renderProducts();
    renderStore();
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-qty').value = '';
    document.getElementById('prod-cat').value = '';
    document.querySelectorAll('#cat-grid .segment-chip').forEach(c => c.classList.remove('picked'));
    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }
  function deleteProduct(id) {
    products = deleteProductById(products, id); // Usando a função importada
    renderProducts(products);
    renderStore(products);
  }
  function renderProducts() {
    const list = document.getElementById('prod-list');
    const empty = document.getElementById('prod-empty');
    const count = document.getElementById('prod-count');
    if (!list) return;
    count.textContent = products.length;
    if (products.length === 0) {
      empty.style.display = 'block';
      list.innerHTML = '';
      list.appendChild(empty);
      return;
    }
    empty.style.display = 'none';
    list.innerHTML = products.map(p => `
      <div class="prod-item">
        <div class="prod-item-info">
          <div class="prod-item-name">${p.name}</div>
          <div class="prod-item-cat">${p.cat}</div>
        </div>
        <div class="prod-item-right">
          <span class="prod-item-price">R$ ${p.price.toFixed(2)}</span>
          <span class="prod-item-qty">${p.qty} un.</span>
          <button class="prod-item-del" onclick="deleteProduct(${p.id})">✕</button>
        </div>
      </div>
    `).join('');
  }

  // ── Loja (área do cliente) ──
  function renderStore() {
    const grid = document.getElementById('store-grid');
    if (!grid) return;
    if (products.length === 0) {
      grid.innerHTML = '<div class="store-empty" id="store-empty">Nenhum produto disponível ainda. Peça para o microempreendedor cadastrar produtos na aba Cadastro.</div>';
      return;
    }
    grid.innerHTML = products.map(p => `
      <div class="store-card gc">
        <div class="store-card-top">
          <div>
            <div class="store-card-name">${p.name}</div>
            <span class="store-card-cat">${p.cat}</span>
          </div>
        </div>
        <div class="store-card-price">R$ ${p.price.toFixed(2)}</div>
        <div class="store-card-stock ${p.qty <= 3 ? 'low' : ''}">${p.qty > 0 ? p.qty + ' un. em estoque' : 'Esgotado'}</div>
        <div class="store-buy-row">
          <input class="store-qty" type="number" min="1" max="${p.qty}" value="1" id="buy-qty-${p.id}" ${p.qty === 0 ? 'disabled' : ''}/>
          <button class="store-buy-btn" onclick="buyProduct(${p.id})" ${p.qty === 0 ? 'disabled' : ''}>Comprar</button>
        </div>
      </div>
    `).join('');
  }

  function buyProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const input = document.getElementById('buy-qty-' + id);
    let qty = parseInt(input.value);
    if (isNaN(qty) || qty <= 0) return;
    if (qty > product.qty) qty = product.qty;

    // baixa automática de estoque
    product.qty -= qty;

    sales.push({
      id: Date.now(),
      productName: product.name,
      qty,
      total: qty * product.price,
      date: new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })
    });

    renderProducts();
    renderStore();
    renderSales();

    const toast = document.getElementById('cart-toast');
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 2600);
  }

  // ── Vendas (histórico, visível na área do microempreendedor) ──
  let sales = [];
  function renderSales() {
    const list = document.getElementById('sales-list');
    const empty = document.getElementById('sales-empty');
    if (!list) return;
    if (sales.length === 0) {
      list.innerHTML = '';
      list.appendChild(empty || document.createElement('div'));
      if (empty) empty.style.display = 'block';
      return;
    }
    list.innerHTML = [...sales].reverse().map(s => `
      <div class="sale-row">
        <div class="sale-row-l">
          <span class="sale-row-name">${s.productName}</span>
          <span class="sale-row-meta">${s.qty} un. · ${s.date}</span>
        </div>
        <span class="sale-row-total">R$ ${s.total.toFixed(2)}</span>
      </div>
    `).join('');
  }

  // ── Bar chart (dashboard) ──
  const salesData = [
    {day:'Seg', val:68}, {day:'Ter', val:82}, {day:'Qua', val:54},
    {day:'Qui', val:91}, {day:'Sex', val:110}, {day:'Sáb', val:95}, {day:'Dom', val:73}
  ];
  const maxVal = Math.max(...salesData.map(d => d.val));
  function buildChart() {
    const chart = document.getElementById('bar-chart');
    if (!chart) return;
    chart.innerHTML = salesData.map((d, i) => `
      <div class="bar-wrap">
        <div class="bar ${i === 4 ? 'accent' : ''}" style="height:${Math.round((d.val / maxVal) * 100)}%"></div>
        <span class="bar-lbl">${d.day}</span>
      </div>
    `).join('');
  }

  // ── Mouse parallax ──
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    document.querySelectorAll('.blob').forEach((b, i) => {
      const d = (i % 2 === 0 ? 1 : -1) * (i * 0.4 + 0.6);
      b.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });

  // Allow Enter key inside system forms (cadastro de produto, negócio)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (!document.getElementById('page-business').classList.contains('active')) return;
    const active = document.activeElement;
    if (!active) return;
    if (['prod-name','prod-price','prod-qty','prod-cat'].includes(active.id)) addProduct();
    if (['biz-owner','biz-name','biz-phone','biz-segment'].includes(active.id)) registerBusiness();
    if (['cli-name','cli-phone'].includes(active.id)) registerClient();
  });

  // ── Restringe telefone a 9 dígitos numéricos enquanto digita ──
  ['biz-phone', 'cli-phone'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.value = onlyDigits(el.value).slice(0, 9);
    });
  });

  // ── Impede estoque negativo ou vazio enquanto digita ──
  const qtyEl = document.getElementById('prod-qty');
  if (qtyEl) {
    qtyEl.addEventListener('input', () => {
      if (qtyEl.value !== '' && parseInt(qtyEl.value, 10) < 0) qtyEl.value = '0';
    });
  }

  initFi();