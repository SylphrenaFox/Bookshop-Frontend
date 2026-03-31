export const deleteProduct = (productId) =>
	fetch(`http://localhost:3003/products/${productId}`, {
		method: 'DELETE',
	});
