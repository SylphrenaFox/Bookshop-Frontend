export const updateProduct = ({
	id,
	title,
	author,
	publisher,
	imageUrl,
	description,
	price,
	categoryId,
	stock,
	publishedAt,
}) =>
	fetch(`http://localhost:3003/products/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			title,
			author,
			publisher,
			description,
			price,
			category_id: categoryId,
			stock,
			published_at: publishedAt,
		}),
	}).then((loadedPost) => loadedPost.json());
