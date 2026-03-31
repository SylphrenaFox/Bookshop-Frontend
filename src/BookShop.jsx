import { useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { Error, Header, Footer, Modal } from './components';
import {
	Authorization,
	Main,
	Registration,
	AdminPanel,
	Catalog,
	Cart,
	ProductPage,
	Profile,
} from './pages';
import { setUser } from './actions';
import { ERROR } from './constants';
import styles from './bookshop.module.css';

export const BookShop = () => {
	const dispatch = useDispatch();

	useLayoutEffect(() => {
		const currentUserDataJSON = sessionStorage.getItem('userData');

		if (!currentUserDataJSON) {
			return;
		}
		const currentUserData = JSON.parse(currentUserDataJSON);

		dispatch(setUser({ ...currentUserData, roleId: Number(currentUserData.roleId) }));
	}, [dispatch]);

	return (
		<div className={styles.appColum}>
			<Header />
			<Routes>
				<Route path="/" element={<Main />}></Route>
				<Route path="/login" element={<Authorization />}></Route>
				<Route path="/register" element={<Registration />}></Route>
				<Route path="/admin" element={<AdminPanel />}></Route>
				<Route path="/profile" element={<Profile />}></Route>
				<Route path="/cart" element={<Cart />}></Route>
				<Route path="/product/:id" element={<ProductPage />}></Route>
				<Route path="/catalog" element={<Catalog />}></Route>
				<Route path="*" element={<Error error={ERROR.PAGE_NOT_EXIST} />}></Route>
			</Routes>
			<Footer />
			<Modal />
		</div>
	);
};
