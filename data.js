// Função para obter produtos filtrados
function getFilteredProducts(products, filterFn) {
  // Retorna os produtos que atendem ao critério definido pela função de filtro (filterFn)
  return products.filter(filterFn);
}

// Função para deletar um produto pelo ID
function deleteProductById(products, id) {
  // Retorna uma nova lista de produtos, excluindo aquele cujo ID corresponde ao fornecido
  return products.filter(p => p.id !== id);
}

// Exportar as funções para serem usadas em outros arquivos
export { getFilteredProducts, deleteProductById };

// Importar as funções de manipulação de dados
import { getFilteredProducts, deleteProductById } from './data.js';

// Função para deletar um produto
function deleteProduct(id) {
  // Atualiza a lista de produtos, removendo o produto com o ID especificado
  products = deleteProductById(products, id); // Usando a função importada

  // Re-renderiza os produtos na interface
  renderProducts(products);

  // Re-renderiza a loja com os produtos atualizados
  renderStore(products);
}

// Função para renderizar produtos
function renderProducts(products) {
  // Seleciona o elemento da lista de produtos pelo ID
  const list = document.getElementById('prod-list');

  // Seleciona o elemento que será exibido quando não houver produtos
  const empty = document.getElementById('prod-empty');

  // Seleciona o elemento que exibe a contagem de produtos
  const count = document.getElementById('prod-count');

  // Se a lista de produtos não existir no DOM, encerra a função
  if (!list) return;

  // Atualiza o texto do elemento de contagem com o número de produtos
  count.textContent = products.length;

  // Verifica se não há produtos na lista
  if (products.length === 0) {
    // Exibe o elemento de "lista vazia"
    empty.style.display = 'block';

    // Limpa o conteúdo da lista de produtos
    list.innerHTML = '';

    // Adiciona o elemento de "lista vazia" à lista
    list.appendChild(empty);
    return; // Encerra a função
  }

  // Caso haja produtos, esconde o elemento de "lista vazia"
  empty.style.display = 'none';

  // Atualiza o conteúdo da lista com os produtos renderizados
  list.innerHTML = products.map(p => `
    <div class="prod-item">
      <!-- Informações do produto -->
      <div class="prod-item-info">
        <!-- Nome do produto -->
        <div class="prod-item-name">${p.name}</div>
        <!-- Categoria do produto -->
        <div class="prod-item-cat">${p.cat}</div>
      </div>
    </div>
  `).join(''); // Junta os elementos gerados em uma única string
}