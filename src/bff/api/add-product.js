import { generateDate } from '../utils';

export const addProduct = ({
	imageUrl,
	title,
	author,
	description,
	publishedAt,
	publisher,
	categoryId,
	stock,
	price,
}) =>
	fetch('http://localhost:3003/products', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			published_at: generateDate(),
			author,
			title,
			description,
			publisher,
			category_id: categoryId,
			stock,
			price,
		}),
	}).then((createdProduct) => createdProduct.json());
