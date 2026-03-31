import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Input } from '../../../components';
import { useServerRequest } from '../../../hooks';
import { ACTION_TYPE } from '../../../actions';
import * as Yup from 'yup';
import styles from './order.module.css';

export const Order = ({ onBack }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const { items, total } = useSelector((state) => state.cart);

	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');
	const [address, setAddress] = useState('');
	const [message, setMessage] = useState('');
	const [errors, setErrors] = useState({});
	const [serverError, setServerError] = useState('');

	const validationSchema = Yup.object({
		name: Yup.string().required('Имя и фамилия обязательны'),
		phone: Yup.string()
			.matches(/^\+?\d{10,15}$/, 'Неверный формат телефона')
			.required('Телефон обязателен'),
		address: Yup.string().required('Адрес обязателен'),
	});

	const handleOrder = async () => {
		setErrors({});
		setServerError('');

		const orderData = {
			items,
			total,
			name,
			phone,
			address,
			date: new Date().toISOString(),
		};

		try {
			await validationSchema.validate(orderData, { abortEarly: false });
			const { error: resError, res } = await requestServer('addOrder', orderData);

			if (resError) {
				setServerError(resError);
				return;
			}

			const orderId = res;
			setMessage(
				`Ваш заказ № ${orderId} оформлен. Менеджер скоро свяжется с вами.`,
			);

			dispatch({
				type: ACTION_TYPE.SET_CART,
				payload: { items: [], total: 0 },
			});
		} catch (err) {
			if (err.name === 'ValidationError') {
				const validationErrors = {};
				err.inner.forEach((error) => {
					validationErrors[error.path] = error.message;
				});
				setErrors(validationErrors);
			} else {
				setServerError(
					'Не удалось оформить заказ: ' +
						(err.message || 'неизвестная ошибка сервера'),
				);
			}
		}
	};

	return (
		<div className={styles.container}>
			{message ? (
				<>
					<p className={styles.message}>{message}</p>
					<Button className={styles.backButton} onClick={onBack}>
						Вернуться в корзину
					</Button>
				</>
			) : (
				<>
					<h2 className={styles.title}>Оформление заказа</h2>

					{serverError && <p className={styles.error}>{serverError}</p>}

					<Input
						className={styles.input}
						placeholder="Имя и фамилия"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
					{errors.name && <p className={styles.error}>{errors.name}</p>}

					<Input
						className={styles.input}
						placeholder="Телефон"
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
					/>
					{errors.phone && <p className={styles.error}>{errors.phone}</p>}

					<Input
						className={styles.input}
						placeholder="Адрес"
						value={address}
						onChange={(e) => setAddress(e.target.value)}
					/>
					{errors.address && <p className={styles.error}>{errors.address}</p>}

					<p className={styles.total}>Итого: {total} руб.</p>

					<div className={styles.buttons}>
						<Button className={styles.submitButton} onClick={handleOrder}>
							Оформить заказ
						</Button>
						<Button className={styles.backButton} onClick={onBack}>
							Вернуться
						</Button>
					</div>
				</>
			)}
		</div>
	);
};
