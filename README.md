# MANIPLY - Plataforma de Gestão para Microempreendedores

**Versão:** 2.0 | **Status:** MVP em Desenvolvimento | **Autor:** Lucas Valente

---

## 📦 Sobre o Projeto

**MANIPLY** é uma plataforma web moderna construída para simplificar a gestão de negócios de microempreendedores. O sistema automatiza o controle de produtos, pedidos e estoque, eliminando processos manuais, planilhas e erros.

### O Diferencial
- **Estoque Automático:** Quando um cliente compra, o estoque é atualizado instantaneamente baseado na receita do produto
- **Sem Complexidade:** Funcionalidades essenciais, interface limpa e intuitiva
- **Tudo em Um Lugar:** Produtos, pedidos, estoque e histórico de vendas centralizados
- **Pronto para Crescer:** Arquitetura escalável preparada para novas funcionalidades

---

## 🎯 Problema & Solução

### O Problema
Microempreendedores enfrentam:
- ❌ Planilhas desatualizadas e propensas a erros
- ❌ Falta de automação nos processos
- ❌ Dificuldade em visualizar estoque real
- ❌ Perda de tempo em tarefas manuais

### A Solução MANIPLY
- ✅ Sistema único e integrado
- ✅ Atualização automática de estoque
- ✅ Dashboard com visão do negócio
- ✅ Foco no que importa: produzir e vender

---

## 🏗️ Arquitetura Técnica

```
P.i-2.0/
├── index.html    → SPA completa com HTML + CSS embutido
├── app.js        → Lógica JavaScript (380+ linhas)
├── Css/          → Organização de estilos (future)
└── README.md     → Documentação
```

### Stack
- **Frontend:** HTML5 + CSS3 + JavaScript Vanilla (ES6+)
- **Arquitetura:** Single Page Application (SPA) com roteamento client-side
- **Armazenamento:** LocalStorage (sessão) / Array em memória
- **Design:** Glassmorphism com animações suaves

---

## 🎨 Design & Frontend

### Visual Identity
- **Cores:** Preto escuro (#060608) com verde neon (#5fe3a1) como destaque
- **Tipografia:** Inter (300-900 weight)
- **Efeitos:** Glassmorphism, parallax interativo, blobs animados
- **Animações:** Fade-in em cascata, micro-interações suaves

### Estrutura de Páginas (8 total)

#### 🌐 Páginas Públicas

| Página | Propósito |
|--------|-----------|
| **Home** | Apresentação: "O que é MANIPLY?" com estatísticas e CTA |
| **Como Funciona** | Fluxo visual em 6 passos (produto → ingredientes → receita → pedido → consulta → estoque automático) |
| **Funcionalidades** | Grid de 7 features com destaque nas principais |
| **Dashboard** | Prévia com 4 cards de métricas + gráfico de barras + indicador de estoque |
| **Tecnologia** | Stack técnico + roadmap em 4 fases de desenvolvimento |
| **Clientes** | Experiência de compra do cliente em 4 passos |
| **Suporte** | Contato, FAQ e informações de status |

#### 🖥️ Sistema Interno

| Aba | Funcionalidade |
|-----|----------------|
| **Cadastro do Negócio** | Dados do empreendedor + catálogo de produtos + histórico de vendas |
| **Pré-visualizar Loja** | Simulação da experiência de compra do cliente |

---

## 🧠 Lógica & Funcionalidades

### 1. Gestão de Produtos
```javascript
// Array em memória (persistência com LocalStorage em desenvolvimento)
let products = []

// Operações
addProduct()        // Validação + armazenamento
deleteProduct(id)   // Remove do catálogo
renderProducts()    // Renderiza lista com preço e estoque
```

**Estrutura:**
```javascript
{
  id: timestamp,
  name: string,
  price: number,
  qty: number,        // Quantidade em estoque
  cat: string         // Categoria
}
```

### 2. Automação de Estoque
Quando um cliente compra:
1. Quantidade é decrementada do produto
2. Venda é registrada no histórico
3. Loja é atualizada em tempo real
4. Toast confirma a operação

```javascript
buyProduct(id) {
  product.qty -= purchaseQty  // Decremento automático
  sales.push({...})           // Registro de venda
  renderProducts()            // Atualiza listagem
  renderStore()               // Atualiza loja
}
```

### 3. Histórico de Vendas
```javascript
let sales = []

// Estrutura
{
  id: timestamp,
  productName: string,
  qty: number,
  total: number,              // qty × price
  date: "28/09/2025 14:30"    // Formato BR
}
```

### 4. Validações
| Campo | Regra |
|-------|-------|
| Nome negócio | Obrigatório |
| WhatsApp | 9 dígitos |
| Produto | Nome + preço + estoque ≥ 1 |
| Categoria | Seleção obrigatória |
| Quantidade compra | 1-max_estoque |

### 5. Interatividade

#### Router de Páginas
```javascript
navigate(page)
// - Remove classe 'active' de todas as páginas
// - Adiciona classe 'active' à página destino
// - Scroll suave ao topo
// - Re-inicializa animações fade-in
// - Constrói gráfico se dashboard
// - Renderiza dados se página de negócio
```

#### Parallax com Mouse
```javascript
// Blobs se movem conforme movimento do mouse
// Cria efeito de profundidade 3D
// Fator diferente para cada blob (parallax layers)
```

#### Fade-in em Cascata
```javascript
// IntersectionObserver
// Elementos com .fi aparecem sequencialmente
// Delay: 65ms entre cada elemento
```

#### Sistema de Abas
```javascript
showSysTab(tab)
// Alterna entre 'cadastro' e 'loja'
// Atualiza dados visíveis
```

---

## 📊 Funcionalidades Principais

### Para o Microempreendedor
- ✅ Cadastro de negócio (nome, responsável, WhatsApp, categoria)
- ✅ Criação de produtos com preço e quantidade
- ✅ 10 categorias predefinidas com busca
- ✅ Visualização de estoque em tempo real
- ✅ Histórico de todas as vendas
- ✅ Dashboard com métricas de vendas

### Para o Cliente
- ✅ Visualização de produtos disponíveis
- ✅ Informações claras: preço, estoque, categoria
- ✅ Compra em poucos cliques
- ✅ Quantidade dinâmica (max = estoque)
- ✅ Confirmação de compra instantânea

---

## 🚀 Como Usar

### Começar
1. Abra `index.html` em um navegador moderno
2. Clique em **"Comece seu negócio"** no topo

### Fluxo Completo
1. **Cadastre o negócio:** Nome, responsável, WhatsApp, categoria
2. **Adicione produtos:** Nome, preço, quantidade, categoria
3. **Veja a loja:** Mude para a aba "Pré-visualizar loja"
4. **Simule uma compra:** Escolha quantidade e clique "Comprar"
5. **Observe a automação:** Estoque desce, venda aparece no histórico

---

## 🎯 Roadmap

### Fase 1 - MVP (Atual) ✅
- Cadastro básico de produtos
- Estoque automático
- Interface intuitiva

### Fase 2 - Painéis (Próxima) 🔄
- Dashboard completo com gráficos
- Relatórios exportáveis
- Alertas de estoque baixo

### Fase 3 - Mobile (Breve) 📱
- Aplicativo mobile
- Notificações push
- Sincronização em tempo real

### Fase 4 - Plataforma Completa 🌍
- Múltiplos usuários
- Pagamentos integrados
- Integração com delivery

---

## 💾 Dados & Armazenamento

**Estado Atual:** Variáveis globais em memória
```javascript
let products = []  // Reseta ao recarregar página
let sales = []     // Reseta ao recarregar página
```

**Próximas Melhorias:**
- LocalStorage para persistência entre sessões
- IndexedDB para grandes volumes
- Sincronização com backend

---

## 📱 Responsividade

Otimizado para desktop com adaptações mobile:
- Grid de 1 coluna em telas < 900px
- Nav links ocultadas, apenas logo
- Espaçamentos reduzidos
- Timeline vira vertical

---

## 🛠️ Categorias Disponíveis

1. 🍰 Alimentos e Bebidas
2. 👗 Moda e Vestuário
3. 💄 Beleza e Estética
4. 🎨 Artesanato
5. 🎁 Papelaria e Presentes
6. 🛠️ Serviços
7. 🪴 Casa e Decoração
8. 🐾 Pet Shop
9. 💻 Tecnologia
10. 🏷️ Outros

---

## 📈 Estatísticas do Código

| Métrica | Valor |
|---------|-------|
| Linhas HTML | ~1.100 |
| Linhas CSS | ~410 |
| Linhas JavaScript | ~320 |
| Componentes visuais | 30+ |
| Páginas | 8 |
| Funções principais | 20+ |
| Animações CSS | 7 |

---

## 🎨 Destaques Técnicos

### CSS
- Variáveis CSS para cores (:root)
- Grid & Flexbox responsivos
- Backdrop-filter para glassmorphism
- Animações com @keyframes
- Media queries para mobile

### JavaScript
- Vanilla JS (sem dependências)
- Validação de entrada robusta
- Manipulação DOM eficiente
- IntersectionObserver para animações
- Event listeners otimizados

### UX
- Feedback visual imediato (toasts)
- Mensagens de erro claras
- Desabilitar elementos apropriadamente
- Scroll suave entre páginas
- Transições elegantes

---

## 💡 Diferenciais

1. **Estoque Automático:** Único no segmento para microempreendedores
2. **Sem Dependências:** Vanilla JS, nenhuma biblioteca externa
3. **Simples & Poderoso:** Fácil usar, mas funcional
4. **Design Moderno:** Glassmorphism e animações suaves
5. **Escalável:** Arquitetura preparada para crescimento

---

## 📞 Contato

- **Email:** valentelucas711@gmail.com
- **GitHub:** LucasV1218

---

**Desenvolvido com ❤️ para simplificar a vida de microempreendedores**

*Última atualização: Setembro 2025*
