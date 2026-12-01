  // ── Router ──
  // Exibe a página solicitada e atualiza os elementos que dependem dela.
  function navigate(page) {
    // Remove o estado ativo de todas as páginas para ocultá-las.
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Localiza a página cujo identificador segue o padrão "page-" + nome.
    const target = document.getElementById('page-' + page);
    // Só ativa a página se ela existir; então volta suavemente ao topo.
    if (target) { target.classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); }
    // Marca como selecionado o link de navegação correspondente à página.
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
    // Aguarda a atualização visual antes de preparar as animações de entrada.
    setTimeout(initFi, 60);
    // Atualiza o gráfico somente ao abrir o painel principal.
    if (page === 'dashboard') buildChart();
    // Atualiza as listas de produtos, loja e vendas ao abrir a área de negócio.
    if (page === 'business') { renderProducts(); renderStore(); renderSales(); }
  }

  // ── Página de negócio: navegação interna por abas (Cadastro do negócio / Pré-visualizar loja) ──
  // Alterna entre as áreas internas da página de negócio.
  function showSysTab(tab) {
    // Esconde todas as áreas internas antes de ativar a escolhida.
    document.querySelectorAll('.sys-view').forEach(v => v.classList.remove('active'));
    // Exibe a área identificada por "sys-" e o nome da aba.
    document.getElementById('sys-' + tab).classList.add('active');
    // Atualiza o destaque visual da aba selecionada.
    document.querySelectorAll('.sys-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    // Recria a loja quando a aba de visualização da loja é aberta.
    if (tab === 'loja') renderStore();
  }

  // Atalho: "Comece seu negócio" -> abre a página de negócio, na aba de Cadastro
  // Verifica a sessão e encaminha a pessoa para o cadastro apropriado.
  function abrirSistema() {
    // Usuários sem sessão precisam autenticar antes de acessar o sistema.
    if (!window.maniplyUser) {
      // Abre o modal de login e encerra esta função.
      window.openAuthModal('login');
      return;
    }
    // Exibe a página de negócio.
    navigate('business');
    // Garante que a aba inicial seja a de cadastro.
    showSysTab('cadastro');
  }

  // ── Fade-in ──
  // Guarda a instância atual do observador de elementos visíveis na tela.
  let observer;
  // Configura as animações de entrada dos elementos da página ativa.
  function initFi() {
    // Interrompe a instância anterior para evitar observadores duplicados.
    if (observer) observer.disconnect();
    // Cria um observador que detecta quando elementos entram na área visível.
    observer = new IntersectionObserver(entries => {
      // Examina cada elemento cuja visibilidade mudou.
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('v'); });
    // Dispara a animação quando ao menos 7% do elemento estiver visível.
    }, { threshold: 0.07 });
    // Seleciona elementos animáveis apenas dentro da página ativa.
    document.querySelectorAll('.page.active .fi').forEach((el) => {
      // Remove a classe visual para reiniciar a animação.
      el.classList.remove('v');
      // Reúne os elementos animáveis que são irmãos diretos do elemento atual.
      const siblings = [...el.parentElement.querySelectorAll(':scope > .fi')];
      // Atrasa cada elemento um pouco mais que o anterior, criando efeito em sequência.
      el.style.transitionDelay = `${siblings.indexOf(el) * 0.065}s`;
      // Passa o elemento ao observador para que ele inicie a animação ao aparecer.
      observer.observe(el);
    });
  }

  // ── Formatação de telefone (apenas dígitos, (00) 00000-0000) ──
  // Limpa e formata o valor digitado como telefone brasileiro.
  function formatPhone(value) {
    // Remove tudo que não for número e limita o telefone a 11 dígitos.
    let digits = value.replace(/\D/g, '').slice(0, 11);
    // Retorna texto vazio quando nenhum dígito foi informado.
    if (digits.length === 0) return '';
    // Inicia a saída com o código de área digitado.
    let out = '(' + digits.slice(0, 2);
    // Depois do código de área, acrescenta o fechamento do parêntese e o início do número.
    if (digits.length > 2) out += ') ' + digits.slice(2, 7);
    // Insere o hífen antes dos quatro últimos dígitos, quando existirem.
    if (digits.length > 7) out += '-' + digits.slice(7, 11);
    // Devolve o telefone parcialmente ou totalmente formatado.
    return out;
  }

  // ── Seleção de segmento (categorias clicáveis) ──
  // Lista de segmentos disponíveis, cada um com nome e ícone para a interface.
  const segments = [
    // Cada objeto associa o texto da categoria ao ícone exibido nas opções.
    { name:'Alimentos e Bebidas', icon:'🍰' }, // Produtos de alimentação e bebidas.
    { name:'Moda e Vestuário', icon:'👗' }, // Roupas, acessórios e itens de moda.
    { name:'Beleza e Estética', icon:'💄' }, // Serviços e produtos de beleza.
    { name:'Artesanato', icon:'🎨' }, // Produtos feitos artesanalmente.
    { name:'Papelaria e Presentes', icon:'🎁' }, // Artigos de papelaria e presentes.
    { name:'Serviços', icon:'🛠️' }, // Atividades prestadas como serviço.
    { name:'Casa e Decoração', icon:'🪴' }, // Itens para casa e decoração.
    { name:'Pet Shop', icon:'🐾' }, // Produtos e serviços para animais.
    { name:'Tecnologia', icon:'💻' }, // Produtos e serviços tecnológicos.
    { name:'Outros', icon:'🏷️' } // Categoria genérica para os demais segmentos.
  ];

  // Posiciona o menu de categorias abaixo do campo ou acima quando falta espaço.
  function adjustDropdownPosition(dropdown, wrap) {
    // Obtém o campo de busca dentro do contêiner, se estiver presente.
    const input = wrap.querySelector('input.segment-search-input');
    // Mede o campo; usa o contêiner como alternativa se não houver campo de busca.
    const rect = (input || wrap).getBoundingClientRect();
    // Define a altura máxima desejada para o menu.
    const maxH = 168;
    // Mede o espaço livre entre o campo e a borda inferior da janela.
    const spaceBelow = window.innerHeight - rect.bottom;
    // Mede o espaço livre acima do campo.
    const spaceAbove = rect.top;

    // Alinha a borda esquerda do menu à do campo e iguala sua largura.
    dropdown.style.left  = rect.left + 'px';
    dropdown.style.width = rect.width + 'px';

    // Se abaixo não couber o menu e houver mais espaço acima, abre para cima.
    if (spaceBelow < maxH + 12 && spaceAbove > spaceBelow) {
      // Restringe a altura ao espaço disponível acima, mantendo uma margem.
      const h = Math.min(maxH, spaceAbove - 12);
      dropdown.style.maxHeight = h + 'px';
      // Desativa o posicionamento pelo topo e define a distância pela base.
      dropdown.style.top = 'auto';
      dropdown.style.bottom = (window.innerHeight - rect.top + 6) + 'px';
    } else {
      // Caso contrário, limita a altura ao espaço existente abaixo.
      const h = Math.min(maxH, spaceBelow - 12);
      dropdown.style.maxHeight = h + 'px';
      // Desativa o posicionamento pela base e coloca o menu sob o campo.
      dropdown.style.bottom = 'auto';
      dropdown.style.top = (rect.bottom + 6) + 'px';
    }
  }

  // Anexa o menu ao documento e o abre na posição calculada.
  function openDropdown(dropdown, wrap) {
    // Move o menu para o body para evitar cortes por contêineres com overflow.
    if (dropdown.parentElement !== document.body) {
      // Registra qual campo controla este menu, para tratar cliques fora dele.
      dropdown.dataset.forInput = wrap.querySelector('input.segment-search-input').id;
      // Anexa o menu diretamente ao documento.
      document.body.appendChild(dropdown);
    }
    // Ativa a classe CSS que torna o menu visível.
    dropdown.classList.add('open');
    // Calcula sua posição em relação ao campo de entrada.
    adjustDropdownPosition(dropdown, wrap);
  }

  // Fecha todos os menus de categoria que estiverem abertos.
  function closeAllDropdowns() {
    document.querySelectorAll('.segment-dropdown').forEach(d => d.classList.remove('open'));
  }
  // Fecha os menus durante a rolagem para evitar que fiquem desalinhados.
  window.addEventListener('scroll', closeAllDropdowns, true);
  // Também fecha os menus quando o tamanho da janela muda.
  window.addEventListener('resize', closeAllDropdowns);

  // Filtra as categorias do negócio com base no texto digitado.
  function filterSegments() {
    // Busca o campo de pesquisa e o menu de opções do segmento do negócio.
    const input = document.getElementById('segment-search');
    const dropdown = document.getElementById('segment-dropdown');
    // Normaliza o texto digitado para tornar a busca sem distinção entre maiúsculas.
    const query = input.value.trim().toLowerCase();
    // Mantém apenas as categorias cujo nome contém o texto digitado.
    const matches = segments.filter(s => s.name.toLowerCase().includes(query));
    // Lê o segmento já selecionado para destacá-lo no menu.
    const current = document.getElementById('biz-segment').value;
    // Monta as opções encontradas ou uma mensagem quando não há correspondências.
    dropdown.innerHTML = matches.length
      ? matches.map(s => `
          <div class="segment-option ${s.name === current ? 'picked' : ''}" onmousedown="pickSegment('${s.name.replace(/'/g,"\\'")}')">
            <span class="segment-option-icon">${s.icon}</span>${s.name}
          </div>
        `).join('')
      : '<div class="segment-empty">Nenhuma categoria encontrada</div>';
    // Abre o menu próximo ao campo de busca do segmento.
    openDropdown(dropdown, document.querySelector('#segment-search').closest('.segment-search-wrap'));
  }

  // Salva a categoria escolhida no campo oculto e apresenta o texto com ícone.
  function pickSegment(name) {
    // Procura na lista o objeto de segmento que corresponde ao nome.
    const seg = segments.find(s => s.name === name);
    // Atualiza o valor que será usado na validação e no cadastro.
    document.getElementById('biz-segment').value = seg ? seg.name : '';
    // Mostra no campo de busca o ícone e o nome da categoria selecionada.
    document.getElementById('segment-search').value = seg ? (seg.icon + ' ' + seg.name) : '';
    // Fecha o menu depois da seleção.
    document.getElementById('segment-dropdown').classList.remove('open');
  }

  // Filtra as mesmas categorias para o campo de categoria do produto.
  function filterProdCat() {
    // Obtém o campo e a lista suspensa associados ao produto.
    const input = document.getElementById('prod-cat');
    const dropdown = document.getElementById('prod-cat-dropdown');
    // Normaliza o texto para comparar sem diferenciar maiúsculas e espaços nas pontas.
    const query = input.value.trim().toLowerCase();
    // Seleciona somente categorias que correspondem à busca.
    const matches = segments.filter(s => s.name.toLowerCase().includes(query));
    // Gera opções com ícone e nome, ou informa que não houve resultados.
    dropdown.innerHTML = matches.length
      ? matches.map(s => `
          <div class="segment-option" onmousedown="pickProdCat('${s.name.replace(/'/g,"\\'")}')">
            <span class="segment-option-icon">${s.icon}</span>${s.name}
          </div>
        `).join('')
      : '<div class="segment-empty">Nenhuma categoria encontrada</div>';
    // Exibe a lista junto ao campo de categoria do produto.
    openDropdown(dropdown, document.querySelector('#prod-cat').closest('.segment-search-wrap'));
  }

  // Registra a categoria escolhida para o produto.
  function pickProdCat(name) {
    // Preenche o campo de categoria com o nome selecionado.
    document.getElementById('prod-cat').value = name;
    // Remove o destaque de erro, pois o campo agora possui valor.
    document.getElementById('prod-cat').classList.remove('field-error');
    // Fecha a lista suspensa.
    document.getElementById('prod-cat-dropdown').classList.remove('open');
  }

  // Fecha menus quando o clique ocorre fora do campo e do próprio menu.
  document.addEventListener('click', (e) => {
    // Verifica cada lista de categorias do documento.
    document.querySelectorAll('.segment-dropdown').forEach(dd => {
      // Ignora menus que já estão fechados.
      if (!dd.classList.contains('open')) return;
      // Recupera o campo que abriu este menu.
      const input = document.getElementById(dd.dataset.forInput);
      // Verifica se o clique ocorreu dentro do campo.
      const clickedInput = input && input.contains(e.target);
      // Verifica se o clique ocorreu dentro das opções.
      const clickedDropdown = dd.contains(e.target);
      // Fecha o menu somente se o clique foi fora de ambos.
      if (!clickedInput && !clickedDropdown) dd.classList.remove('open');
    });
  });

  // ── Cadastro do negócio (microempreendedor) ──
  // Valida os dados obrigatórios e atualiza o resumo do negócio cadastrado.
  function registerBusiness() {
    // Lê e remove espaços externos dos campos informados.
    const owner    = document.getElementById('biz-owner').value.trim();
    const bizName  = document.getElementById('biz-name').value.trim();
    const phone    = document.getElementById('biz-phone').value.trim();
    const segment  = document.getElementById('biz-segment').value.trim();
    // Guarda as referências dos elementos que receberão os estados de validação.
    const nameEl   = document.getElementById('biz-name');
    const phoneEl  = document.getElementById('biz-phone');
    const segEl    = document.getElementById('segment-search');
    const errorMsg = document.getElementById('biz-msg-error');

    // Destaca cada campo conforme a presença do seu valor obrigatório.
    nameEl.classList.toggle('field-error', !bizName);
    phoneEl.classList.toggle('field-error', !phone);
    segEl.classList.toggle('field-error', !segment);

    // Bloqueia o cadastro se nome, telefone ou segmento estiverem vazios.
    if (!bizName || !phone || !segment) {
      // Exibe a mensagem de validação.
      errorMsg.style.display = 'block';
      // Esconde a mensagem automaticamente após 2,8 segundos.
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      // Interrompe antes de atualizar o negócio.
      return;
    }
    // Esconde qualquer erro anterior quando os campos passam na validação.
    errorMsg.style.display = 'none';

    // Atualiza o resumo visível com os dados do negócio.
    document.getElementById('biz-active-name').textContent = bizName;
    document.getElementById('biz-active-owner').textContent = 'Responsável: ' + owner;
    document.getElementById('biz-active-phone').textContent = phone || 'Não informado';
    document.getElementById('biz-active-segment').textContent = segment;
    // Oculta o estado vazio e exibe a área com os dados cadastrados.
    document.getElementById('biz-empty').style.display = 'none';
    document.getElementById('biz-active').style.display = 'block';
    // Exibe a confirmação de cadastro.
    const msg = document.getElementById('biz-msg');
    msg.style.display = 'block';
    // Remove a confirmação após 2,4 segundos.
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Cadastro do cliente (nome + telefone) ──
  // Valida os dados básicos do cliente e apresenta a confirmação.
  function registerClient() {
    // Lê os valores dos campos e remove espaços excedentes.
    const name  = document.getElementById('cli-name').value.trim();
    const phone = document.getElementById('cli-phone').value.trim();
    // Guarda os elementos que terão indicação de erro.
    const nameEl  = document.getElementById('cli-name');
    const phoneEl = document.getElementById('cli-phone');
    const errorMsg = document.getElementById('cli-msg-error');

    // Marca como inválido qualquer campo obrigatório sem valor.
    nameEl.classList.toggle('field-error', !name);
    phoneEl.classList.toggle('field-error', !phone);

    // Não prossegue enquanto nome ou telefone estiverem ausentes.
    if (!name || !phone) {
      // Mostra a mensagem de erro de preenchimento.
      errorMsg.style.display = 'block';
      // Oculta o aviso após 2,8 segundos.
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      return;
    }
    // Limpa o aviso de erro quando os dados estão preenchidos.
    errorMsg.style.display = 'none';
    // Exibe a confirmação do cadastro do cliente.
    const msg = document.getElementById('cli-msg');
    msg.style.display = 'block';
    // Esconde a confirmação após 2,4 segundos.
    setTimeout(() => msg.style.display = 'none', 2400);
  }

  // ── Produtos + Estoque (área do microempreendedor) ──
  // Mantém em memória os produtos cadastrados enquanto a página está aberta.
  let products = [];
  // Valida os dados do formulário e adiciona um produto ao estoque.
  function addProduct() {
    // Lê os dados textuais e numéricos do formulário.
    const name  = document.getElementById('prod-name').value.trim();
    const priceRaw = document.getElementById('prod-price').value;
    const qtyRaw   = document.getElementById('prod-qty').value;
    // Converte os valores digitados para número decimal e inteiro.
    const price = parseFloat(priceRaw);
    let qty   = parseInt(qtyRaw);
    // Lê a categoria escolhida.
    const cat   = document.getElementById('prod-cat').value.trim();
    // Guarda os campos e a mensagem usados para exibir erros.
    const nameEl  = document.getElementById('prod-name');
    const catEl   = document.getElementById('prod-cat');
    const priceEl = document.getElementById('prod-price');
    const qtyEl   = document.getElementById('prod-qty');
    const errorMsg = document.getElementById('prod-msg-error');

    // Considera inválido preço vazio, não numérico ou menor/igual a zero.
    const priceInvalid = priceRaw === '' || isNaN(price) || price <= 0;
    // Considera inválida a quantidade vazia ou que não possa ser convertida em inteiro.
    const qtyInvalid   = qtyRaw === '' || isNaN(qty);

    // Destaca cada campo inválido para orientar o preenchimento.
    nameEl.classList.toggle('field-error', !name);
    catEl.classList.toggle('field-error', !cat);
    priceEl.classList.toggle('field-error', priceInvalid);
    qtyEl.classList.toggle('field-error', qtyInvalid);

    // Interrompe a inclusão caso qualquer dado obrigatório esteja inválido.
    if (!name || !cat || priceInvalid || qtyInvalid) {
      // Exibe a mensagem que indica dados inválidos.
      errorMsg.style.display = 'block';
      // Esconde a mensagem depois de 2,8 segundos.
      setTimeout(() => errorMsg.style.display = 'none', 2800);
      return;
    }
    // Oculta qualquer erro anterior após validação bem-sucedida.
    errorMsg.style.display = 'none';
    // Normaliza quantidades negativas para zero.
    if (qty < 0) qty = 0;
    // Limita a quantidade a oito dígitos para evitar valores excessivamente longos.
    if (String(qty).length > 8) { qty = parseInt(String(qty).slice(0, 8)); }
    // Adiciona o produto ao array com identificador baseado no horário atual.
    products.push({ id: Date.now(), name, price, qty, cat });
    // Atualiza a lista de produtos e os cartões da loja.
    renderProducts();
    renderStore();
    // Limpa os campos após salvar o produto.
    document.getElementById('prod-name').value = '';
    document.getElementById('prod-price').value = '';
    document.getElementById('prod-qty').value = '';
    document.getElementById('prod-cat').value = '';
    // Exibe a confirmação de inclusão.
    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    // Esconde a confirmação após 2,4 segundos.
    setTimeout(() => msg.style.display = 'none', 2400);
  }
  // Remove da lista o produto que possui o identificador recebido.
  function deleteProduct(id) {
    // Delega a filtragem para o utilitário de dados da aplicação.
    products = window.ManiplyData.deleteProductById(products, id);
    // Atualiza a lista do cadastro e a pré-visualização da loja.
    renderProducts();
    renderStore();
  }
  // Desenha novamente a lista de produtos cadastrados.
  function renderProducts() {
    // Localiza a lista, o estado vazio e o contador de produtos.
    const list = document.getElementById('prod-list');
    const empty = document.getElementById('prod-empty');
    const count = document.getElementById('prod-count');
    // Sai sem renderizar se a página não contém a lista.
    if (!list) return;
    // Atualiza o contador com a quantidade de produtos cadastrados.
    count.textContent = products.length;
    // Trata separadamente o caso em que ainda não há produtos.
    if (products.length === 0) {
      // Mostra a mensagem de lista vazia.
      empty.style.display = 'block';
      // Remove os itens anteriores da lista.
      list.innerHTML = '';
      // Coloca a mensagem vazia dentro da lista.
      list.appendChild(empty);
      return;
    }
    // Oculta a mensagem vazia quando há produtos cadastrados.
    empty.style.display = 'none';
    // Gera um cartão com nome, categoria, preço, estoque e botão de remoção para cada produto.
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
  // Renderiza os produtos como cartões que podem ser comprados.
  function renderStore() {
    // Localiza o contêiner da loja.
    const grid = document.getElementById('store-grid');
    // Sai se a página atual não tiver grade da loja.
    if (!grid) return;
    // Mostra uma orientação quando ainda não existem produtos.
    if (products.length === 0) {
      grid.innerHTML = '<div class="store-empty" id="store-empty">Nenhum produto disponível ainda. Peça para o microempreendedor cadastrar produtos na aba Cadastro.</div>';
      return;
    }
    // Cria um cartão com nome, categoria, preço, estoque e controles de compra.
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

  // Processa uma compra, atualiza o estoque e registra a venda.
  function buyProduct(id) {
    // Procura o produto correspondente ao identificador recebido.
    const product = products.find(p => p.id === id);
    // Encerra se o produto não existir mais na lista.
    if (!product) return;
    // Obtém o campo de quantidade associado ao cartão do produto.
    const input = document.getElementById('buy-qty-' + id);
    // Converte a quantidade solicitada para um inteiro.
    let qty = parseInt(input.value);
    // Ignora quantidades inválidas, vazias ou menores/iguais a zero.
    if (isNaN(qty) || qty <= 0) return;
    // Limita a compra ao estoque realmente disponível.
    if (qty > product.qty) qty = product.qty;

    // baixa automática de estoque
    // Subtrai do estoque a quantidade comprada.
    product.qty -= qty;

    // Acrescenta uma entrada ao histórico de vendas.
    sales.push({
      // Gera um identificador para a venda.
      id: Date.now(),
      // Guarda o nome do produto, a quantidade e o valor total.
      productName: product.name,
      qty,
      total: qty * product.price,
      // Registra data e hora em formato brasileiro.
      date: new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })
    });

    // Atualiza as telas que dependem do estoque e do histórico de vendas.
    renderProducts();
    renderStore();
    renderSales();

    // Exibe a confirmação visual da compra.
    const toast = document.getElementById('cart-toast');
    toast.style.display = 'block';
    // Fecha a confirmação depois de 2,6 segundos.
    setTimeout(() => toast.style.display = 'none', 2600);
  }

  // ── Vendas (histórico, visível na área do microempreendedor) ──
  // Mantém as vendas feitas durante a sessão atual da página.
  let sales = [];
  // Desenha o histórico de vendas mais recentes primeiro.
  function renderSales() {
    // Localiza o contêiner das vendas e o aviso de lista vazia.
    const list = document.getElementById('sales-list');
    const empty = document.getElementById('sales-empty');
    // Não tenta renderizar se a tela não tiver essa lista.
    if (!list) return;
    // Exibe a mensagem vazia quando não há vendas.
    if (sales.length === 0) {
      // Limpa registros anteriores e reinsere o aviso, se disponível.
      list.innerHTML = '';
      list.appendChild(empty || document.createElement('div'));
      // Garante que a mensagem vazia esteja visível.
      if (empty) empty.style.display = 'block';
      return;
    }
    // Inverte uma cópia do histórico e gera uma linha para cada venda.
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
  // Cada item informa uma abreviação de dia e seu valor demonstrativo de vendas.
  const salesData = [
    {day:'Seg', val:68}, {day:'Ter', val:82}, {day:'Qua', val:54}, // Segunda, terça e quarta-feira.
    {day:'Qui', val:91}, {day:'Sex', val:110}, {day:'Sáb', val:95}, {day:'Dom', val:73} // Quinta a domingo.
  ];
  // Calcula o maior valor para normalizar a altura de todas as barras.
  const maxVal = Math.max(...salesData.map(d => d.val));
  // Desenha o gráfico semanal dentro do elemento correspondente.
  function buildChart() {
    // Localiza o contêiner das barras.
    const chart = document.getElementById('bar-chart');
    // Sai sem ação se a página atual não tiver o gráfico.
    if (!chart) return;
    // Converte cada dado em uma barra proporcional ao maior valor.
    chart.innerHTML = salesData.map((d, i) => `
      <div class="bar-wrap">
        <div class="bar ${i === 4 ? 'accent' : ''}" style="height:${Math.round((d.val / maxVal) * 100)}%"></div>
        <span class="bar-lbl">${d.day}</span>
      </div>
    `).join('');
  }

    // ── Mouse parallax ──
  // Move os elementos decorativos conforme o ponteiro percorre a janela.
  document.addEventListener('mousemove', (e) => {
    // Calcula o deslocamento horizontal relativo ao centro da tela.
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    // Calcula o deslocamento vertical relativo ao centro da tela.
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    // Aplica o movimento a cada forma decorativa da página.
    document.querySelectorAll('.blob').forEach((b, i) => {
      // Alterna a direção e a intensidade entre as formas.
      const d = (i % 2 === 0 ? 1 : -1) * (i * 0.4 + 0.6);
      // Atualiza a transformação visual com os deslocamentos calculados.
      b.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });

  // ── Atalho de teclado para os formulários da área de negócio ──
  // Permite enviar os formulários da área de negócio pressionando Enter.
  document.addEventListener('keydown', (e) => {
    // Ignora qualquer tecla diferente de Enter.
    if (e.key !== 'Enter') return;
    // Só executa os formulários quando a página de negócio está aberta.
    if (!document.getElementById('page-business').classList.contains('active')) return;
    // Identifica qual campo está atualmente focado.
    const active = document.activeElement;
    // Encerra se o navegador não informar um elemento ativo.
    if (!active) return;
    // Enter nos campos de produto adiciona o produto.
    if (['prod-name','prod-price','prod-qty','prod-cat'].includes(active.id)) addProduct();
    // Enter nos campos do negócio tenta registrar o negócio.
    if (['biz-owner','biz-name','biz-phone','segment-search'].includes(active.id)) registerBusiness();
    // Enter nos campos do cliente tenta registrar o cliente.
    if (['cli-name','cli-phone'].includes(active.id)) registerClient();
  });

  // Inicializa as animações assim que este script é carregado.
  initFi();
