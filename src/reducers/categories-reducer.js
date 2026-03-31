import { ACTION_TYPE } from '../actions';

const initialState = {
	categories: [],
};

export function categoriesReducer(state = initialState, action) {
	switch (action.type) {
		case ACTION_TYPE.SET_CATEGORIES_DATA:
			return { ...state, categories: action.payload };
		default:
			return state;
	}
}
