import { fetchCategories } from '../bff/operations';
import { setCategoriesData } from './set-categories-data';

export const loadCategoriesAsync = () => (dispatch) =>
	fetchCategories().then((categoriesData) => {
		if (categoriesData.res) {
			dispatch(setCategoriesData(categoriesData.res));
		}
		return categoriesData;
	});
