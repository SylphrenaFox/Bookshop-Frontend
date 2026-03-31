import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { H2, Loader } from '../../components';
import { useServerRequest } from '../../hooks';
import { selectUserSession } from '../../selectors';
import styles from './profile.module.css';

export const Profile = () => {
	const session = useSelector(selectUserSession);
	const requestServer = useServerRequest();

	const [userData, setUserData] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const loadData = async () => {
			setIsLoading(true);
			setError(null);

			if (!session) {
				setError('Необходимо авторизоваться');
				setIsLoading(false);
				return;
			}

			try {
				const result = await requestServer('fetchUser');

				if (result.error) {
					setError(result.error);
				} else {
					setUserData(result.res);
				}
			} catch {
				setError('Ошибка загрузки данных');
			} finally {
				setIsLoading(false);
			}
		};

		loadData();
	}, [session, requestServer]);

	return (
		<div className={styles.container}>
			<H2 className={styles.title}>Личный кабинет</H2>

			{isLoading && <Loader />}

			{error && <p className={styles.error}>{error}</p>}

			{!isLoading && !error && !userData && (
				<div className={styles.notFound}>
					Данные пользователя не найдены. Попробуйте обновить страницу.
				</div>
			)}

			{!isLoading && !error && userData && (
				<>
					<div className={styles.infoBlock}>
						<h2 className={styles.blockTitle}>Личная информация</h2>
						<p>
							<strong>Email:</strong> {userData?.email || 'Не указано'}
						</p>
						<p>
							<strong>Имя:</strong>{' '}
							{userData?.name ||
								userData?.orders?.[0]?.name ||
								'Не указано'}
						</p>
						{userData?.registeredAt && (
							<p>
								<strong>Дата регистрации:</strong> {userData.registeredAt}
							</p>
						)}
					</div>
					<div className={styles.ordersBlock}>
						<h2 className={styles.blockTitle}>
							Мои заказы ({userData?.orders?.length || 0})
						</h2>

						{!userData?.orders || userData.orders.length === 0 ? (
							<p className={styles.noOrders}>У вас ещё нет заказов.</p>
						) : (
							userData.orders.map((order) => (
								<div key={order.id} className={styles.orderCard}>
									<div className={styles.orderHeader}>
										<strong>Заказ №{order.id} </strong>
										<span>
											{new Date(order.date).toLocaleDateString(
												'ru-RU',
											)}
										</span>
									</div>

									<p>
										<strong>Получатель:</strong> {order.name}
									</p>
									<p>
										<strong>Телефон:</strong> {order.phone}
									</p>
									<p>
										<strong>Адрес:</strong> {order.address}
									</p>
									<p className={styles.total}>
										<strong>Итого:</strong> {order.total} ₽
									</p>

									<details className={styles.orderDetails}>
										<summary>
											Состав заказа ({order.items.length} товаров)
										</summary>
										<ul className={styles.itemsList}>
											{order.items.map((item, idx) => (
												<li key={idx}>
													{item.title} ({item.author}) —{' '}
													{item.quantity} шт. × {item.price} ₽
												</li>
											))}
										</ul>
									</details>
								</div>
							))
						)}
					</div>
				</>
			)}
		</div>
	);
};
