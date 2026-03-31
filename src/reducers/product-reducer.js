import { ACTION_TYPE } from '../actions';

const initialProductState = {
	id: '',
	title: '',
	author: '',
	publisher: '',
	image_url: '',
	description: '',
	price: '',
	category_id: '',
	stock: 0,
	published_at: '',
};

export const productReducer = (state = initialProductState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_PRODUCT_DATA:
			return {
				...state,
				...action.payload,
			};
		case ACTION_TYPE.RESET_PRODUCT_DATA:
			return initialProductState;
		default:
			return state;
	}
};
