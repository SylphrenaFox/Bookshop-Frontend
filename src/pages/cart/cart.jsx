import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
	removeFromCart,
	setCart,
	updateQuantity,
	CLOSE_MODAL,
	openModal,
} from '../../actions';
import { Button, Input } from '../../components';
import { ROLE } from '../../constants';
import { Order } from './components/order';
import { selectUserRole } from '../../selectors';
import styles from './cart.module.css';

export const Cart = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { items, total } = useSelector((state) => state.cart);
	const role = useSelector(selectUserRole);
	const [isOrdering, setIsOrdering] = useState(false);

	useEffect(() => {
		const handleStorageChange = (event) => {
			if (event.key === 'persist:root') {
				const persistedState = JSON.parse(localStorage.getItem('persist:root'));
				if (persistedState && persistedState.cart) {
					const cartState = JSON.parse(persistedState.cart);
					dispatch(setCart(cartState));
				}
			}
		};
		window.addEventListener('storage', handleStorageChange);
		return () => {
			window.removeEventListener('storage', handleStorageChange);
		};
	}, [dispatch]);

	const handleContinue = () => {
		if (role === ROLE.GUEST) {
			dispatch(
				openModal({
					text: 'Пожалуйста, войдите в аккаунт для оформления заказа.',
					onConfirm: () => {
						dispatch(CLOSE_MODAL);
						navigate('/login');
					},
					onCancel: () => dispatch(CLOSE_MODAL),
				}),
			);
		} else if (role === ROLE.ADMIN) {
			dispatch(
				openModal({
					text: 'Вы должны залогиниться как клиент, а не как администратор.',
					onConfirm: () => dispatch(CLOSE_MODAL()),
					onCancel: () => dispatch(CLOSE_MODAL()),
				}),
			);
		} else if (role === ROLE.CLIENT) {
			setIsOrdering(true);
		}
	};

	if (isOrdering) {
		return <Order onBack={() => setIsOrdering(false)} />;
	}

	return (
		<div className={styles.container}>
			<h2 className={styles.title}>Корзина</h2>
			{items.length === 0 ? (
				<p className={styles.empty}>Корзина пуста</p>
			) : (
				<>
					<div className={styles.itemsList}>
						{items.map((item) => (
							<div key={item.productId} className={styles.item}>
								<p className={styles.itemTitle}>
									{item.title} ({item.author})
								</p>
								<Input
									className={styles.quantityInput}
									type="number"
									value={item.quantity}
									min="1"
									onChange={(e) =>
										dispatch(
											updateQuantity(
												item.productId,
												+e.target.value,
											),
										)
									}
								/>
								<p className={styles.itemPrice}>
									{item.price * item.quantity} руб.
								</p>
								<Button
									className={styles.removeButton}
									onClick={() =>
										dispatch(removeFromCart(item.productId))
									}
								>
									Удалить
								</Button>
							</div>
						))}
					</div>
					<p className={styles.total}>Итого: {total} руб.</p>
					<Button className={styles.continueButton} onClick={handleContinue}>
						Продолжить оформление
					</Button>
				</>
			)}
		</div>
	);
};
