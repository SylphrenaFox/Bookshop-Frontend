import { getProducts } from '../api';

export const fetchProducts = async (
	searchTitle,
	searchAuthor,
	page,
	limit,
	categoryId,
	sortParam,
) => {
	const { products, links } = await getProducts(
		searchTitle,
		searchAuthor,
		page,
		limit,
		categoryId,
		sortParam,
	);
	return {
		error: null,
		res: {
			products: products.map((product) => ({
				...product,
			})),
			links,
		},
	};
};
