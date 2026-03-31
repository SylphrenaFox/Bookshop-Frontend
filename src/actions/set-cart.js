import { ACTION_TYPE } from './action-type';

export const setCart = (cartState) => ({
	type: ACTION_TYPE.SET_CART,
	payload: cartState,
});
