import { getCategories } from '../api/get-categories';

export const fetchCategories = async () => {
	let categories;
	let error;
	try {
		categories = await getCategories();
	} catch (categoriesError) {
		error = categoriesError;
	}
	if (error) {
		return { error, res: null };
	}
	return { error: null, res: categories };
};
