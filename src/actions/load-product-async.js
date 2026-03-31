import { setProductData } from './set-product-data';

export const loadProductAsync = (requestServer, productId) => (dispatch) =>
	requestServer('fetchPost', productId).then((productData) => {
		if (productData.res) {
			dispatch(setProductData(productData.res));
		}
		return productData;
	});
