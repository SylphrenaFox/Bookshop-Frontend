export const transformProduct = (dbProduct) => ({
	id: dbProduct.id,
	title: dbProduct.title,
	author: dbProduct.author,
	publisher: dbProduct.publisher,
	imageUrl: dbProduct.image_url,
	description: dbProduct.description,
	price: dbProduct.price,
	categoryId: dbProduct.category_id,
	stock: dbProduct.stock,
	publishedAt: dbProduct.published_at,
});
