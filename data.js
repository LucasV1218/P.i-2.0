function getFilteredProducts(products, filterFn) {
  return products.filter(filterFn);
}

function deleteProductById(products, id) {
  return products.filter(product => product.id !== id);
}

window.ManiplyData = Object.freeze({
  getFilteredProducts,
  deleteProductById
  
});
