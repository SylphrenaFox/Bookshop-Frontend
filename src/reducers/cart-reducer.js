import { ACTION_TYPE } from '../actions';

const initialState = {
	items: [],
	total: 0,
};

export function cartReducer(state = initialState, action) {
	switch (action.type) {
		case ACTION_TYPE.ADD_TO_CART: {
			const { productId, title, author, price } = action.payload;
			const existingItem = state.items.find((item) => item.productId === productId);
			let newItems;
			if (existingItem) {
				newItems = state.items.map((item) =>
					item.productId === productId
						? { ...item, quantity: item.quantity + 1 }
						: item,
				);
			} else {
				newItems = [
					...state.items,
					{ productId, title, author, price, quantity: 1 },
				];
			}
			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0,
			);
			return { ...state, items: newItems, total };
		}
		case ACTION_TYPE.REMOVE_FROM_CART: {
			const newItems = state.items.filter(
				(item) => item.productId !== action.payload,
			);
			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0,
			);
			return { ...state, items: newItems, total };
		}
		case ACTION_TYPE.UPDATE_QUANTITY: {
			const { productId, quantity } = action.payload;
			const newItems = state.items
				.map((item) =>
					item.productId === productId ? { ...item, quantity } : item,
				)
				.filter((item) => item.quantity > 0);
			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0,
			);
			return { ...state, items: newItems, total };
		}
		case ACTION_TYPE.SET_CART: {
			return { ...state, ...action.payload };
		}
		default:
			return state;
	}
}
