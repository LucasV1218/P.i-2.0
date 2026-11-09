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
    if (!window.maniplyUser) {
      window.openAuthModal('login');
      return;
    }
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

  // ── Formatação de telefone (apenas dígitos, (00) 00000-0000) ──
  function formatPhone(value) {
    let digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length === 0) return '';
    let out = '(' + digits.slice(0, 2);
    if (digits.length > 2) out += ') ' + digits.slice(2, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 11);
    return out;
  }

  // ── Seleção de segmento (categorias clicáveis) ──
  const segments = [
    { name:'Alimentos e Bebidas', icon:'🍰' },
    { name:'Moda e Vestuário', icon:'👗' },
    { name:'Beleza e Estética', icon:'💄' },
    { name:'Artesanato', icon:'🎨' },
    { name:'Papelaria e Presentes', icon:'🎁' },
    { name:'Serviços', icon:'🛠️' },
    { name:'Casa e Decoração', icon:'🪴' },
    { name:'Pet Shop', icon:'🐾' },
    { name:'Tecnologia', icon:'💻' },
    { name:'Outros', icon:'🏷️' }
  ];

  function adjustDropdownPosition(dropdown, wrap) {
    const input = wrap.querySelector('input.segment-search-input');
    const rect = (input || wrap).getBoundingClientRect();
    const maxH = 168;
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    dropdown.style.left  = rect.left + 'px';
    dropdown.style.width = rect.width + 'px';

    if (spaceBelow < maxH + 12 && spaceAbove > spaceBelow) {
      const h = Math.min(maxH, spaceAbove - 12);
      dropdown.style.maxHeight = h + 'px';
      dropdown.style.top = 'auto';
      dropdown.style.bottom = (window.innerHeight - rect.top + 6) + 'px';
    } else {
      const h = Math.min(maxH, spaceBelow - 12);
      dropdown.style.maxHeight = h + 'px';
      dropdown.style.bottom = 'auto';
      dropdown.style.top = (rect.bottom + 6) + 'px';
    }
  }

  function openDropdown(dropdown, wrap) {
    if (dropdown.parentElement !== document.body) {
      dropdown.dataset.forInput = wrap.querySelector('input.segment-search-input').id;
      document.body.appendChild(dropdown);
    }
    dropdown.classList.add('open');
    adjustDropdownPosition(dropdown, wrap);
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.segment-dropdown').forEach(d => d.classList.remove('open'));
  }
  window.addEventListener('scroll', closeAllDropdowns, true);
  window.addEventListener('resize', closeAllDropdowns);

  function filterSegments() {
    const input = document.getElementById('segment-search');
    const dropdown = document.getElementById('segment-dropdown');
    const query = input.value.trim().toLowerCase();
    const matches = segments.filter(s => s.name.toLowerCase().includes(query));
    const current = document.getElementById('biz-segment').value;
    dropdown.innerHTML = matches.length
      ? matches.map(s => `
          <div class="segment-option ${s.name === current ? 'picked' : ''}" onmousedown="pickSegment('${s.name.replace(/'/g,"\\'")}')">
            <span class="segment-option-icon">${s.icon}</span>${s.name}
          </div>
        `).join('')
      : '<div class="segment-empty">Nenhuma categoria encontrada</div>';
    openDropdown(dropdown, document.querySelector('#segment-search').closest('.segment-search-wrap'));
  }

  function pickSegment(name) {
    const seg = segments.find(s => s.name === name);
    document.getElementById('biz-segment').value = seg ? seg.name : '';
    document.getElementById('segment-search').value = seg ? (seg.icon + ' ' + seg.name) : '';
    document.getElementById('segment-dropdown').classList.remove('open');
  }

  function filterProdCat() {
    const input = document.getElementById('prod-cat');
    const dropdown = document.getElementById('prod-cat-dropdown');
    const query = input.value.trim().toLowerCase();
    const matches = segments.filter(s => s.name.toLowerCase().includes(query));
    dropdown.innerHTML = matches.length
      ? matches.map(s => `
          <div class="segment-option" onmousedown="pickProdCat('${s.name.replace(/'/g,"\\'")}')">
            <span class="segment-option-icon">${s.icon}</span>${s.name}
          </div>
        `).join('')
      : '<div class="segment-empty">Nenhuma categoria encontrada</div>';
    openDropdown(dropdown, document.querySelector('#prod-cat').closest('.segment-search-wrap'));
  }

  function pickProdCat(name) {
    document.getElementById('prod-cat').value = name;
    document.getElementById('prod-cat').classList.remove('field-error');
    document.getElementById('prod-cat-dropdown').classList.remove('open');
  }

  document.addEventListener('click', (e) => {
    document.querySelectorAll('.segment-dropdown').forEach(dd => {
      if (!dd.classList.contains('open')) return;
      const input = document.getElementById(dd.dataset.forInput);
      const clickedInput = input && input.contains(e.target);
      const clickedDropdown = dd.contains(e.target);
      if (!clickedInput && !clickedDropdown) dd.classList.remove('open');
    });
  });

  // ── Cadastro do negócio (microempreendedor) ──
  function registerBusiness() {
    const owner    = document.getElementById('biz-owner').value.trim();
    const bizName  = document.getElementById('biz-name').value.trim();
    const phone    = document.getElementById('biz-phone').value.trim();
    const segment  = document.getElementById('biz-segment').value.trim();
    const nameEl   = document.getElementById('biz-name');
    const phoneEl  = document.getElementById('biz-phone');
    const segEl    = document.getElementById('segment-search');
    const errorMsg = document.getElementById('biz-msg-error');

    nameEl.classList.toggle('field-error', !bizName);
    phoneEl.classList.toggle('field-error', !phone);
    segEl.classList.toggle('field-error', !segment);

    if (!bizName || !phone || !segment) {
      errorMsg.style.display = 'block';
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      return;
    }
    errorMsg.style.display = 'none';

    document.getElementById('biz-active-name').textContent = bizName;
    document.getElementById('biz-active-owner').textContent = 'Responsável: ' + owner;
    document.getElementById('biz-active-phone').textContent = phone || 'Não informado';
    document.getElementById('biz-active-segment').textContent = segment;
    document.getElementById('biz-empty').style.display = 'none';
    document.getElementById('biz-active').style.display = 'block';
    const msg = document.getElementById('biz-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Cadastro do cliente (nome + telefone) ──
  function registerClient() {
    const name  = document.getElementById('cli-name').value.trim();
    const phone = document.getElementById('cli-phone').value.trim();
    const nameEl  = document.getElementById('cli-name');
    const phoneEl = document.getElementById('cli-phone');
    const errorMsg = document.getElementById('cli-msg-error');

    nameEl.classList.toggle('field-error', !name);
    phoneEl.classList.toggle('field-error', !phone);

    if (!name || !phone) {
      errorMsg.style.display = 'block';
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      return;
    }
    errorMsg.style.display = 'none';
    const msg = document.getElementById('cli-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Produtos + Estoque (área do microempreendedor) ──
  let products = [];
  function addProduct() {
    const name  = document.getElementById('prod-name').value.trim();
    const priceRaw = document.getElementById('prod-price').value;
    const qtyRaw   = document.getElementById('prod-qty').value;
    const price = parseFloat(priceRaw);
    let qty   = parseInt(qtyRaw);
    const cat   = document.getElementById('prod-cat').value.trim();
    const nameEl  = document.getElementById('prod-name');
    const catEl   = document.getElementById('prod-cat');
    const priceEl = document.getElementById('prod-price');
    const qtyEl   = document.getElementById('prod-qty');
    const errorMsg = document.getElementById('prod-msg-error');

    const priceInvalid = priceRaw === '' || isNaN(price) || price <= 0;
    const qtyInvalid   = qtyRaw === '' || isNaN(qty);

    nameEl.classList.toggle('field-error', !name);
    catEl.classList.toggle('field-error', !cat);
    priceEl.classList.toggle('field-error', priceInvalid);
    qtyEl.classList.toggle('field-error', qtyInvalid);

    if (!name || !cat || priceInvalid || qtyInvalid) {
      errorMsg.style.display = 'block';
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      return;
    }
    errorMsg.style.display = 'none';
    if (qty < 0) qty = 0;
    if (String(qty).length > 8) { qty = parseInt(String(qty).slice(0, 8)); }
    products.push({ id: Date.now(), name, price, qty, cat });
    renderProducts();
    renderStore();
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-qty').value = '';
    document.getElementById('prod-cat').value = '';
    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2400);
  }
  function deleteProduct(id) {
    products = window.ManiplyData.deleteProductById(products, id);
    renderProducts();
    renderStore();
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
    if (['biz-owner','biz-name','biz-phone','segment-search'].includes(active.id)) registerBusiness();
    if (['cli-name','cli-phone'].includes(active.id)) registerClient();
  });

  initFi();
