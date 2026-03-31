import { ACTION_TYPE } from './action-type';

export const updateQuantity = (productId, quantity) => ({
	type: ACTION_TYPE.UPDATE_QUANTITY,
	payload: { productId, quantity },
});
