<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>MANIPLY</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="Css/style.css"/>
</head>
<body>

<!-- GLASS BG -->
<div class="glass-canvas" aria-hidden="true">
  <div class="blob blob-1"></div>
  <div class="blob blob-2"></div>
  <div class="blob blob-3"></div>
  <div class="blob blob-4"></div>
  <svg class="ribbon" style="right:-60px;top:60px;width:420px;opacity:.9;" viewBox="0 0 420 700" fill="none">
    <path d="M210 30 C310 120 340 260 260 380 C180 500 120 560 180 680" stroke="url(#r1a)" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M210 30 C310 120 340 260 260 380 C180 500 120 560 180 680 C195 680 200 670 200 660 C145 545 202 492 278 374 C358 252 326 116 222 28 Z" fill="url(#rf1)" opacity=".45"/>
    <defs>
      <linearGradient id="r1a" x1="160" y1="0" x2="300" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="rgba(200,220,255,0.8)"/><stop offset="40%" stop-color="rgba(180,140,255,0.6)"/><stop offset="70%" stop-color="rgba(95,227,161,0.6)"/><stop offset="100%" stop-color="rgba(255,200,120,0.4)"/></linearGradient>
      <linearGradient id="rf1" x1="160" y1="0" x2="300" y2="700" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="rgba(160,200,255,1)"/><stop offset="50%" stop-color="rgba(160,120,255,1)"/><stop offset="100%" stop-color="rgba(95,227,161,1)"/></linearGradient>
    </defs>
  </svg>
  <svg class="ribbon" style="left:-50px;bottom:50px;width:300px;opacity:.75;transform:rotate(15deg)" viewBox="0 0 300 500" fill="none">
    <path d="M150 20 C230 100 240 210 180 310 C120 415 65 450 100 520" stroke="url(#r2a)" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M150 20 C230 100 240 210 180 310 C120 415 65 450 100 520 C115 520 118 510 118 500 C82 432 135 398 192 298 C253 196 240 90 162 16 Z" fill="url(#rf2)" opacity=".38"/>
    <defs>
      <linearGradient id="r2a" x1="100" y1="0" x2="200" y2="520" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="rgba(255,200,120,0.8)"/><stop offset="50%" stop-color="rgba(95,227,161,0.6)"/><stop offset="100%" stop-color="rgba(140,180,255,0.5)"/></linearGradient>
      <linearGradient id="rf2" x1="100" y1="0" x2="200" y2="520" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="rgba(255,180,80,1)"/><stop offset="100%" stop-color="rgba(95,227,161,1)"/></linearGradient>
    </defs>
  </svg>
</div>

<!-- NAV -->
<nav>
  <div class="logo" onclick="navigate('home')">
    <div class="logo-mark">m</div>
    MANIPLY
  </div>
  <ul class="nav-links">
    <li><a onclick="navigate('how')" data-page="how">Como funciona</a></li>
    <li><a onclick="navigate('features')" data-page="features">Funcionalidades</a></li>
    <li><a onclick="navigate('dashboard')" data-page="dashboard">Dashboard</a></li>
    <li><a onclick="navigate('tech')" data-page="tech">Tecnologia</a></li>
    <li><a onclick="navigate('clients')" data-page="clients">Clientes</a></li>
    <li><a onclick="navigate('contact')" data-page="contact">Suporte</a></li>
  </ul>
  <div id="auth-user-area"></div>
  <button class="auth-open-btn" id="auth-open-login" onclick="openAuthModal('login')">Entrar</button>
  <div class="nav-cta" onclick="abrirSistema()" title="Acesso exclusivo para microempreendedores">Comece seu negócio ↗</div>
</nav>

<!-- ══════════ HOME ══════════ -->
<div class="page active" id="page-home">
  <div class="hero">
    <div class="hero-content">
      <div class="hero-pill fi"><span class="hero-pill-dot"></span>Plataforma de Gestão para Microempreendedores</div>
      <h1 class="hero-title fi">MANIPLY</h1>
      <p class="hero-tagline fi">Gerencie produtos, pedidos e estoque do seu negócio em um único lugar — sem planilhas, sem erros, sem complicação.</p>
      <div class="hero-actions fi">
        <button class="btn-primary" onclick="navigate('how')">Ver como funciona →</button>
        <button class="btn-ghost" onclick="navigate('features')">Funcionalidades</button>
      </div>
    </div>
  </div>
  <div class="stats-bar fi">
    <div class="stat"><div class="stat-num">100%</div><div class="stat-label">Automático</div></div>
    <div class="stat"><div class="stat-num">0</div><div class="stat-label">Planilhas manuais</div></div>
    <div class="stat"><div class="stat-num">1</div><div class="stat-label">Sistema integrado</div></div>
    <div class="stat"><div class="stat-num">MVP</div><div class="stat-label">Metodologia ágil</div></div>
  </div>
  <div class="sec">
    <div class="container">
      <p class="eyebrow fi">O que é o Maniply?</p>
      <h2 class="sec-title fi">Da receita ao estoque,<br/>tudo em um só lugar.</h2>
      <p class="sec-body fi">Uma plataforma criada para microempreendedores que precisam organizar seus negócios sem depender de processos manuais ou ferramentas complicadas.</p>
      <div class="what-grid">
        <div class="what-card big gc fi">
          <div class="app-icon">m</div>
          <div><p>Pensado para quem vende qualquer tipo de produto — o Maniply conecta seus produtos às suas receitas, e as receitas ao seu estoque. Quando um pedido entra, o sistema cuida do restante.</p></div>
        </div>
        <div class="what-card gc fi"><span class="what-icon">🎯</span><h3>Para quem é?</h3><p>Microempreendedores de qualquer segmento que precisam de controle real sem a complexidade dos ERPs tradicionais.</p></div>
        <div class="what-card gc fi"><span class="what-icon">⚡</span><h3>Qual o diferencial?</h3><p>Atualização automática de estoque baseada nas receitas dos seus produtos — zero retrabalho, zero divergências.</p></div>
      </div>
    </div>
  </div>
  
<div class="auth-overlay" id="auth-overlay" role="dialog" aria-modal="true" aria-labelledby="auth-title">
  <section class="auth-card">
    <button class="auth-close" type="button" onclick="closeAuthModal()" aria-label="Fechar">×</button>
    <div class="logo" style="margin-bottom:24px;cursor:default"><div class="logo-mark">m</div> MANIPLY</div>
    <h2 id="auth-title">Entre na sua conta</h2>
    <p class="auth-description" id="auth-description">Acesse o painel do seu negócio com segurança.</p>
    <div id="auth-message" class="auth-message" role="status" aria-live="polite"></div>
    <form id="auth-form">
      <label class="auth-field" id="auth-name-wrap" hidden><span>Nome completo</span><input id="auth-name" name="name" type="text" autocomplete="name" maxlength="120" /></label>
      <label class="auth-field"><span>E-mail</span><input id="auth-email" name="email" type="email" autocomplete="email" required maxlength="254" /></label>
      <label class="auth-field" id="auth-password-wrap"><span>Senha</span><input id="auth-password" name="password" type="password" autocomplete="current-password" minlength="8" required /></label>
      <button class="auth-submit" id="auth-submit" type="submit">Entrar</button>
    </form>
    <div class="auth-switches"><button class="auth-link" type="button" id="auth-toggle-mode">Criar uma conta</button><button class="auth-link" type="button" id="auth-forgot">Esqueci minha senha</button></div>
  </section>
</div>

<footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ ABOUT ══════════ -->
<!-- ══════════ HOW ══════════ -->
<div class="page" id="page-how">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Como funciona?</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">Simples de usar,<br/>inteligente por dentro.</h1></div>
      <p class="page-hero-sub fi">Do cadastro ao estoque — cada etapa foi pensada para eliminar o trabalho manual do seu dia a dia.</p>
    </div>
  </div>
  <div class="sec">
    <div class="container">
      <div class="how-layout">
        <div class="flow-list fi">

          <div class="flow-item">
            <div class="flow-text"><span class="flow-sub">1 Produto</span><span class="flow-desc">Cadastre seus <strong>produtos</strong> com nome, preço e quantidade</span></div>
            <div class="flow-mock">
              <div class="mock-row"><span class="mock-emoji">🧁</span><div class="mock-row-info"><span class="mock-row-title">Brigadeiro Gourmet</span><span class="mock-row-sub">R$ 2,50</span></div><span class="mock-badge">40 un</span></div>
            </div>
          </div>

          <div class="flow-item">
            <div class="flow-text"><span class="flow-sub">2 Ingredientes</span><span class="flow-desc">Registre os <strong>ingredientes</strong> ou insumos que você utiliza</span></div>
            <div class="flow-mock">
              <div class="mock-tags">
                <span class="mock-tag">🥛 Leite condensado</span>
                <span class="mock-tag">🍫 Chocolate</span>
                <span class="mock-tag">🧈 Manteiga</span>
              </div>
            </div>
          </div>

          <div class="flow-item">
            <div class="flow-text"><span class="flow-sub">3 Receita</span><span class="flow-desc">Vincule cada produto à sua <strong>receita ou composição</strong></span></div>
            <div class="flow-mock">
              <div class="mock-link">
                <span class="mock-tag main">🧁 Brigadeiro</span>
                <span class="mock-link-line"></span>
                <div class="mock-link-targets">
                  <span class="mock-tag small">🥛 Leite</span>
                  <span class="mock-tag small">🍫 Choc.</span>
                  <span class="mock-tag small">🧈 Mant.</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flow-item">
            <div class="flow-text"><span class="flow-sub">4 Pedido</span><span class="flow-desc">Receba um <strong>pedido</strong> do cliente e registre no sistema</span></div>
            <div class="flow-mock">
              <div class="mock-ticket">
                <span class="mock-ticket-num">Pedido #032</span>
                <span class="mock-ticket-item">🧁 Brigadeiro Gourmet <strong>× 10</strong></span>
                <span class="mock-ticket-client">Cliente: João</span>
              </div>
            </div>
          </div>

          <div class="flow-item">
            <div class="flow-text"><span class="flow-sub">5 Consulta</span><span class="flow-desc">O sistema <strong>consulta a receita</strong> do produto automaticamente</span></div>
            <div class="flow-mock">
              <div class="mock-scan">
                <span class="mock-tag main">🧁 Brigadeiro</span>
                <span class="mock-scan-glass">🔎</span>
                <span class="mock-scan-label">verificando receita…</span>
              </div>
            </div>
          </div>

          <div class="flow-item accent">
            <div class="flow-text"><span class="flow-sub">Pronto</span><span class="flow-desc"><strong>Estoque atualizado instantaneamente</strong> — sem nenhuma intervenção manual</span></div>
            <div class="flow-mock">
              <div class="mock-stock">
                <div class="mock-stock-labels"><span>Leite condensado</span><span>40 → 30 un</span></div>
                <div class="mock-stock-bar"><div class="mock-stock-fill"></div></div>
              </div>
            </div>
          </div>

        </div>
        <div class="compare-cards fi">
          <div class="cmp-card gc"><h4>Antes do Maniply</h4><p>Planilhas desatualizadas, pedidos no papel, estoque divergente e tempo desperdiçado em tarefas que não geram receita. Erros constantes e decisões baseadas em dados incorretos.</p></div>
          <div class="cmp-card gc good"><h4>Com o Maniply</h4><p>Um único sistema cuida de tudo — do cadastro ao estoque — para você focar no que realmente importa: produzir e vender. Dados sempre atualizados, em tempo real.</p></div>
          <div class="cmp-card gc"><h4>Visão do negócio</h4><p>Acompanhe produtos disponíveis, histórico de vendas e movimentação do estoque. Tudo centralizado, nada se perde.</p></div>
        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ FEATURES ══════════ -->
<div class="page" id="page-features">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Funcionalidades</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">O que o Maniply<br/>faz por você.</h1></div>
      <p class="page-hero-sub fi">Cada funcionalidade foi desenhada para resolver um problema real do dia a dia de quem vende.</p>
    </div>
  </div>
  <div class="sec">
    <div class="container">
      <div class="feat-big fi">
        <div class="feat gc"><span class="feat-icon">📦</span><h3>Cadastro de Produtos</h3><p>Nome, preço e quantidade. Simples assim — sem planilhas.</p></div>
        <div class="feat gc"><span class="feat-icon">📋</span><h3>Gestão de Receitas</h3><p>Ligue os ingredientes ao produto e o estoque se ajusta sozinho a cada venda.</p></div>
      </div>
      <div class="feat-grid fi">
        <div class="feat gc"><span class="feat-icon">🛒</span><h3>Pedidos & Vendas</h3><p>Registre uma venda em segundos.</p></div>
        <div class="feat gc"><span class="feat-icon">📊</span><h3>Estoque Automático</h3><p>Vendeu, o estoque já desconta. Sem trabalho manual.</p></div>
        <div class="feat gc"><span class="feat-icon">🗂️</span><h3>Visão Centralizada</h3><p>Tudo do seu negócio, num só lugar.</p></div>
        <div class="feat gc soon"><span class="feat-icon" style="opacity:.4;">📈</span><h3>Dashboard & Relatórios</h3><p>Gráficos e alertas de estoque — em breve.</p></div>
        <div class="feat gc soon" style="grid-column:2/4;"><span class="feat-icon" style="opacity:.4;">🛵</span><h3>Delivery & Pagamentos Online</h3><p>Delivery e pagamento digital — em breve.</p></div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ NEGÓCIO (COMECE SEU NEGÓCIO) ══════════ -->
<div class="page" id="page-business">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Plataforma Maniply</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">O sistema,<br/>separado do site.</h1></div>
      <p class="page-hero-sub fi">Um ambiente próprio: aqui você cadastra seu negócio e seus produtos, e o estoque se atualiza sozinho a cada venda.</p>
    </div>
  </div>
  <div class="sec" style="padding-top:36px;">
    <div class="container">
      <div class="sys-shell fi">
        <div class="sys-topbar">
          <div class="sys-brand"><div class="logo-mark">m</div>MANIPLY <span class="sys-brand-tag">● Sistema</span></div>
          <div class="sys-tabs">
            <button class="sys-tab active" data-tab="cadastro" onclick="showSysTab('cadastro')">Cadastro do negócio</button>
            <button class="sys-tab" data-tab="loja" onclick="showSysTab('loja')">Pré-visualizar loja</button>
          </div>
        </div>

        <div class="sys-body">

          <!-- ── CADASTRO (EMPREENDEDOR + PRODUTOS) ── -->
          <div class="sys-view active" id="sys-cadastro">
            <div class="sys-view-head">
              <h2>Área do microempreendedor</h2>
              <p>Cadastre os dados do seu negócio e os produtos que você vende. Essa área é de uso interno — separada da loja que os clientes veem.</p>
            </div>

            <div class="founder-layout">
              <div class="form-card gc">
                <h3>Dados do negócio</h3>
                <div class="form-group">
                  <label>Nome do responsável</label>
                  <input class="form-input" id="biz-owner" type="text" placeholder="Ex: Maria Silva"/>
                </div>
                <div class="form-group">
                  <label>Nome do negócio</label>
                  <input class="form-input" id="biz-name" type="text" placeholder="Ex: Doces da Maria" oninput="this.classList.remove('field-error');"/>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>WhatsApp</label>
                    <input class="form-input" id="biz-phone" type="text" inputmode="numeric" placeholder="(00) 00000-0000" maxlength="15" onkeydown="if(['-','+','e','E'].includes(event.key)) event.preventDefault();" oninput="this.value = formatPhone(this.value); this.classList.remove('field-error');"/>
                  </div>
                  <div class="form-group" style="grid-column:1/-1;">
                    <label>Categoria</label>
                    <div class="segment-search-wrap">
                      <span class="segment-search-icon">🏷️</span>
                      <input class="form-input segment-search-input" id="segment-search" type="text" placeholder="Buscar categoria…" autocomplete="off" oninput="filterSegments(); this.classList.remove('field-error');" onfocus="filterSegments()"/>
                      <input type="hidden" id="biz-segment" value=""/>
                      <div class="segment-dropdown" id="segment-dropdown"></div>
                    </div>
                  </div>
                </div>
                <button class="form-submit" onclick="registerBusiness()">Cadastrar negócio</button>
                <div class="form-msg success" id="biz-msg">✓ Negócio cadastrado com sucesso!</div>
                <div class="form-msg error" id="biz-msg-error">⚠ Informe nome, WhatsApp e categoria do negócio.</div>
              </div>

              <div class="gc" style="padding:28px;">
                <h3 style="font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--dim);margin-bottom:18px;">Negócio ativo</h3>
                <div id="biz-empty" style="color:rgba(255,255,255,0.3);font-size:.88rem;">Nenhum negócio cadastrado ainda nesta sessão.</div>
                <div id="biz-active" style="display:none;">
                  <p style="font-size:1.1rem;font-weight:800;" id="biz-active-name"></p>
                  <p style="color:var(--dim);font-size:.86rem;margin-top:4px;" id="biz-active-owner"></p>
                  <p style="color:var(--dim);font-size:.82rem;margin-top:14px;">📞 <span id="biz-active-phone"></span></p>
                  <p style="color:var(--dim);font-size:.82rem;">🏷️ <span id="biz-active-segment"></span></p>
                </div>
              </div>
            </div>

            <div class="divider-label">Catálogo de produtos</div>

            <div class="products-layout">
              <div class="form-card gc">
                <h3>Novo produto</h3>
                <div class="form-group">
                  <label>Nome do produto</label>
                  <input class="form-input" id="prod-name" type="text" placeholder="Ex: Brigadeiro Gourmet" oninput="this.classList.remove('field-error');"/>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>Preço (R$)</label>
                    <input class="form-input" id="prod-price" type="number" min="0" step="0.01" placeholder="0,00" onkeydown="if(['-','+','e','E'].includes(event.key)) event.preventDefault();" oninput="if(this.value < 0) this.value = 0; this.classList.remove('field-error');"/>
                  </div>
                  <div class="form-group">
                    <label>Quantidade em estoque</label>
                    <input class="form-input" id="prod-qty" type="number" min="0" max="99999999" step="1" maxlength="8" placeholder="0" inputmode="numeric" onkeydown="if(['-','+','e','E','.',','].includes(event.key)) event.preventDefault();" oninput="this.value = this.value.replace(/[^0-9]/g,'').slice(0,8); this.classList.remove('field-error');"/>
                  </div>
                </div>
                <div class="form-group">
                  <label>Categoria</label>
                  <div class="segment-search-wrap">
                    <span class="segment-search-icon">🏷️</span>
                    <input class="form-input segment-search-input" id="prod-cat" type="text" placeholder="Buscar categoria…" autocomplete="off" oninput="filterProdCat(); this.classList.remove('field-error');" onfocus="filterProdCat()"/>
                    <div class="segment-dropdown" id="prod-cat-dropdown"></div>
                  </div>
                </div>
                <button class="form-submit" onclick="addProduct()">Cadastrar produto</button>
                <div class="form-msg success" id="form-msg">✓ Produto cadastrado com sucesso!</div>
                <div class="form-msg error" id="prod-msg-error">⚠ Informe nome, preço, quantidade em estoque e categoria.</div>
              </div>

              <div class="prod-panel gc">
                <div class="prod-panel-header">
                  <h3>Produtos e estoque</h3>
                  <span class="prod-count" id="prod-count">0</span>
                </div>
                <div class="prod-list" id="prod-list">
                  <div class="prod-empty" id="prod-empty">Nenhum produto cadastrado ainda.<br/>Adicione seu primeiro produto ao lado.</div>
                </div>
              </div>
            </div>

            <div class="divider-label">Vendas realizadas</div>
            <div class="gc" style="padding:26px;">
              <p style="font-size:.78rem;color:var(--dim);margin-bottom:16px;">Toda venda feita pelo cliente na aba <strong style="color:var(--white);">Clientes</strong> aparece aqui e já desconta do estoque acima — automaticamente.</p>
              <div class="sales-list" id="sales-list">
                <div class="sales-empty" id="sales-empty">Nenhuma venda registrada ainda.</div>
              </div>
            </div>
          </div>

          <!-- ── PRÉ-VISUALIZAÇÃO DA LOJA DO CLIENTE ── -->
          <div class="sys-view" id="sys-loja">
            <div class="sys-view-head">
              <h2>Veja como o cliente compra</h2>
              <p>Esta é uma prévia da experiência que o seu cliente vê: ele informa <strong style="color:var(--white);">nome</strong> e <strong style="color:var(--white);">telefone</strong>, escolhe a quantidade e finaliza — o estoque acima é atualizado na hora.</p>
            </div>

            <div class="form-card gc" style="max-width:420px;margin-bottom:28px;">
              <h3>Seus dados</h3>
              <div class="form-group">
                <label>Nome</label>
                <input class="form-input" id="cli-name" type="text" placeholder="Seu nome" oninput="this.classList.remove('field-error');"/>
              </div>
              <div class="form-group">
                <label>Telefone</label>
                <input class="form-input" id="cli-phone" type="text" inputmode="numeric" placeholder="(00) 00000-0000" maxlength="15" onkeydown="if(['-','+','e','E'].includes(event.key)) event.preventDefault();" oninput="this.value = formatPhone(this.value); this.classList.remove('field-error');"/>
              </div>
              <button class="form-submit" onclick="registerClient()">Cadastrar</button>
              <div class="form-msg success" id="cli-msg">✓ Cadastro realizado com sucesso!</div>
              <div class="form-msg error" id="cli-msg-error">⚠ Informe seu nome e telefone.</div>
            </div>

            <div class="store-grid" id="store-grid">
              <div class="store-empty" id="store-empty">Nenhum produto disponível ainda. Peça para o microempreendedor cadastrar produtos na aba Cadastro.</div>
            </div>
            <div class="cart-toast" id="cart-toast">✓ Compra realizada! Estoque atualizado automaticamente.</div>
          </div>

        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ CLIENTES (RESUMO) ══════════ -->
<div class="page" id="page-clients">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Para quem compra</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">A loja,<br/>direto do microempreendedor.</h1></div>
      <p class="page-hero-sub fi">Um resumo rápido de como funciona a experiência de compra para você, cliente.</p>
    </div>
  </div>
  <div class="sec">
    <div class="container">
      <div class="how-layout">
        <div class="flow-list fi">
          <div class="flow-item">
            <div class="flow-icon">🛍️</div>
            <div class="flow-text"><span class="flow-sub">1 Produtos</span><span class="flow-desc">Veja os <strong>produtos disponíveis</strong> do microempreendedor, com preço e quantidade em estoque</span></div>
          </div>
          <div class="flow-item">
            <div class="flow-icon">📝</div>
            <div class="flow-text"><span class="flow-sub">2 Cadastro</span><span class="flow-desc">Informe apenas seu <strong>nome</strong> e <strong>telefone</strong> — rápido e sem burocracia</span></div>
          </div>
          <div class="flow-item">
            <div class="flow-icon">🧮</div>
            <div class="flow-text"><span class="flow-sub">3 Quantidade</span><span class="flow-desc">Escolha a <strong>quantidade</strong> que deseja comprar de cada produto</span></div>
          </div>
          <div class="flow-item accent">
            <div class="flow-icon">✓</div>
            <div class="flow-text"><span class="flow-sub">Pronto</span><span class="flow-desc"><strong>Compra finalizada</strong> — o estoque do microempreendedor é atualizado na hora</span></div>
          </div>
        </div>
        <div class="compare-cards fi">
          <div class="cmp-card gc good"><h4>Sem complicação</h4><p>Nada de cadastros longos ou aplicativos separados: você compra em poucos cliques, direto pelo espaço do microempreendedor.</p></div>
          <div class="cmp-card gc"><h4>Estoque sempre real</h4><p>O que você vê disponível é exatamente o que existe — o estoque é atualizado automaticamente a cada compra.</p></div>
        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ DASHBOARD ══════════ -->
<div class="page" id="page-dashboard">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Dashboard</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">Visão geral<br/>do negócio.</h1></div>
      <p class="page-hero-sub fi">Acompanhe as métricas do seu negócio em tempo real — vendas, estoque e desempenho.</p>
    </div>
  </div>
  <div class="sec">
    <div class="container">
      <div class="dash-grid fi">
        <div class="dash-stat-card gc">
          <span class="ds-label">Vendas hoje</span>
          <div class="ds-val">R$ 1.240</div>
          <span class="ds-trend up">↑ 18% vs ontem</span>
        </div>
        <div class="dash-stat-card gc">
          <span class="ds-label">Pedidos do mês</span>
          <div class="ds-val">347</div>
          <span class="ds-trend up">↑ 24 esta semana</span>
        </div>
        <div class="dash-stat-card gc">
          <span class="ds-label">Produtos ativos</span>
          <div class="ds-val">28</div>
          <span class="ds-sub">3 com estoque baixo</span>
        </div>
        <div class="dash-stat-card gc">
          <span class="ds-label">Ticket médio</span>
          <div class="ds-val">R$ 57</div>
          <span class="ds-trend warn">↓ 3% vs semana passada</span>
        </div>
      </div>
      <div class="dash-bottom fi">
        <div class="dash-chart-card gc">
          <h4>Vendas — últimos 7 dias</h4>
          <div class="bar-chart" id="bar-chart"></div>
        </div>
        <div class="dash-stock-card gc">
          <h4>Nível de estoque</h4>
          <div class="stock-row"><span class="stock-name">Produto A</span><div class="stock-bar-wrap"><div class="stock-bar-fill ok" style="width:82%"></div></div><span class="stock-val">82%</span></div>
          <div class="stock-row"><span class="stock-name">Produto B</span><div class="stock-bar-wrap"><div class="stock-bar-fill ok" style="width:65%"></div></div><span class="stock-val">65%</span></div>
          <div class="stock-row"><span class="stock-name">Produto C</span><div class="stock-bar-wrap"><div class="stock-bar-fill warn" style="width:18%;background:#ffc850"></div></div><span class="stock-val">18%</span></div>
          <div class="stock-row"><span class="stock-name">Produto D</span><div class="stock-bar-wrap"><div class="stock-bar-fill low" style="width:8%"></div></div><span class="stock-val">8%</span></div>
          <div class="stock-row"><span class="stock-name">Produto E</span><div class="stock-bar-wrap"><div class="stock-bar-fill ok" style="width:91%"></div></div><span class="stock-val">91%</span></div>
        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ TECH ══════════ -->
<div class="page" id="page-tech">
  <div class="page-hero">
    <div class="container">
      <div><p class="eyebrow fi">Tecnologia</p><h1 class="sec-title fi" style="font-size:clamp(2.5rem,6vw,5rem);">Uma base sólida,<br/>pronta para crescer.</h1></div>
      <p class="page-hero-sub fi">Você não precisa entender de tecnologia para confiar nela. Por trás do Maniply está um sistema de dados mais seguro e sempre atualizado, pensado para acompanhar o ritmo do seu negócio.</p>
    </div>
  </div>
  <div class="sec">
    <div class="container">
      <div class="tech-stack fi">
        <div class="tech-card gc"><span class="tech-card-icon">⚡</span><h3>Desempenho</h3><p>Tudo acontece na hora, sem travar.</p><span class="tech-tag">Rápido</span></div>
        <div class="tech-card gc"><span class="tech-card-icon">🔒</span><h3>Segurança dos dados</h3><p>Seus dados e os do cliente, protegidos.</p><span class="tech-tag">Confiável</span></div>
        <div class="tech-card gc"><span class="tech-card-icon">🔄</span><h3>Evolução contínua</h3><p>Melhorias constantes, sempre chegando.</p><span class="tech-tag">Sempre melhorando</span></div>
        <div class="tech-card gc"><span class="tech-card-icon">🌱</span><h3>Pronto para crescer</h3><p>Cresce junto com o seu negócio.</p><span class="tech-tag">Escalável</span></div>
      </div>
      <div class="tech-future gc fi" style="margin-top:14px;">
        <h3>O que vem por aí</h3>
        <div class="future-items">
          <span class="future-tag"><span class="dot"></span>Aplicativo mobile</span>
          <span class="future-tag"><span class="dot"></span>Pagamentos integrados</span>
          <span class="future-tag"><span class="dot"></span>Integração com delivery</span>
          <span class="future-tag"><span class="dot"></span>Relatórios em PDF</span>
          <span class="future-tag"><span class="dot"></span>Alertas de estoque baixo</span>
          <span class="future-tag"><span class="dot"></span>Múltiplos usuários</span>
        </div>
      </div>
      <div class="arch-timeline fi">
        <div class="timeline-steps">
          <div class="ts active-phase"><div class="ts-label">Hoje</div><div class="ts-title">Gestão essencial</div><div class="ts-body">Cadastro, vendas e estoque automático, tudo em um só lugar.</div></div>
          <div class="ts"><div class="ts-label">Próxima etapa</div><div class="ts-title">Painéis e relatórios</div><div class="ts-body">Relatórios exportáveis e alertas inteligentes de estoque baixo.</div></div>
          <div class="ts"><div class="ts-label">Em breve</div><div class="ts-title">App mobile</div><div class="ts-body">Gerencie seu negócio direto do celular, onde você estiver.</div></div>
          <div class="ts"><div class="ts-label">Visão de futuro</div><div class="ts-title">Plataforma completa</div><div class="ts-body">Múltiplos usuários, delivery e pagamentos integrados.</div></div>
        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<!-- ══════════ SUPORTE ══════════ -->
<div class="page" id="page-contact">
  <div class="contact-big">
    <p class="eyebrow fi" style="justify-content:center;display:flex;">Suporte</p>
    <h1 class="fi">Como podemos<br/>ajudar?</h1>
    <p class="fi">Tire suas dúvidas sobre o Maniply e conheça um pouco mais sobre o projeto.</p>
  </div>
  <div class="sec">
    <div class="container">
      <div class="contact-layout">
        <div class="contact-main gc fi">
          <div>
            <h2>Fale com<br/>o suporte</h2>
            <p>Tem dúvidas sobre como cadastrar produtos, registrar vendas ou usar a plataforma? Nossa equipe está pronta para ajudar.</p>
          </div>
          <div class="contact-links">
            <a class="contact-link" href="mailto:valentelucas711@gmail.com"><span>✉️</span> suporte@maniply.com</a>
            <a class="contact-link" href="#" onclick="return false;"><span>💬</span> Chat de suporte (em breve)</a>
          </div>
        </div>
        <div class="contact-side fi">
          <div class="contact-info-card gc"><h4>Suporte</h4><p>Equipe Maniply</p><span>Prontos para ajudar microempreendedores e clientes a aproveitar melhor a plataforma.</span></div>
          <div class="contact-info-card gc"><h4>Tempo de resposta</h4><p>Até 24h úteis</p><span>Respondemos dúvidas e solicitações o mais rápido possível.</span></div>
          <div class="contact-info-card gc"><h4>Status da plataforma</h4><p style="color:var(--green);">● Em desenvolvimento ativo</p><span>Novas funcionalidades sendo planejadas com base no retorno de quem usa.</span></div>
        </div>
      </div>
    </div>
  </div>
  <footer><span>© 2025 MANIPLY</span><span style="font-style:italic;font-weight:900;">m</span><span>Lucas Valente</span></footer>
</div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>
<script src="supabase-config.js"></script>
<script src="supabaseClient.js"></script>
<script src="data.js"></script>
<script src="app.js"></script>
<script src="auth.js"></script>

</body>
</html>
