import { transformProduct } from '../transformers';

export const getProducts = (
	searchTitle,
	searchAuthor,
	page = 1,
	limit,
	categoryId,
	sortParam,
) => {
	let url = `http://localhost:3003/products?`;
	const params = [];

	if (searchTitle) {
		params.push(`title_like=${searchTitle.trim()}`);
	}
	if (searchAuthor) {
		params.push(`author_like=${searchAuthor.trim()}`);
	}
	if (categoryId) {
		params.push(`category_id=${categoryId}`);
	}
	if (page && limit) {
		params.push(`_page=${page}`);
		params.push(`_limit=${limit}`);
	}
	if (sortParam) {
		const [sortField, sortOrder] = sortParam.split('_');
		params.push(`_sort=${sortField}`);
		params.push(`_order=${sortOrder}`);
	}

	if (params.length > 0) {
		url += params.join('&');
	} else {
		url = url.slice(0, -1);
	}

	return fetch(url)
		.then((loadedProducts) => {
			return Promise.all([
				loadedProducts.json(),
				loadedProducts.headers.get('Link'),
			]);
		})
		.then(([loadedProducts, links]) => {
			return {
				products: loadedProducts && loadedProducts.map(transformProduct),
				links,
			};
		});
};
