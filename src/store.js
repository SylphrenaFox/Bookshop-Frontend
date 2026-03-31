import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import storage from 'redux-persist/lib/storage';
import { thunk } from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';
import {
	cartReducer,
	userReducer,
	usersReducer,
	categoriesReducer,
	productReducer,
	productsReducer,
} from './reducers';
import { appReducer } from './reducers/app-reducer';

const reducer = combineReducers({
	cart: cartReducer,
	user: userReducer,
	users: usersReducer,
	product: productReducer,
	products: productsReducer,
	categories: categoriesReducer,
	app: appReducer,
});

const persistConfig = {
	key: 'root',
	storage,
	whitelist: ['cart'],
};

const persistedReducer = persistReducer(persistConfig, reducer);

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
export const store = createStore(
	persistedReducer,
	composeEnhancers(applyMiddleware(thunk)),
);
export const persistor = persistStore(store);
