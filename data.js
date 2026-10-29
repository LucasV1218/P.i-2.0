

// Função para obter produtos filtrados
function getFilteredProducts(products, filterFn) {
  return products.filter(filterFn);
}

// Função para deletar um produto pelo ID
function deleteProductById(products, id) {
  return products.filter(p => p.id !== id);
}

// Exportar as funções para serem usadas em outros arquivos
export { getFilteredProducts, deleteProductById };

// Importar as funções de manipulação de dados
import { getFilteredProducts, deleteProductById } from './data.js';

// Função para deletar um produto
function deleteProduct(id) {
  products = deleteProductById(products, id); // Usando a função importada
  renderProducts(products);
  renderStore(products);
}

// Função para renderizar produtos
function renderProducts(products) {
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
        <button class="prod-item-del" data-id="${p.id}">✕</button>
      </div>
    </div>
  `).join('');
}