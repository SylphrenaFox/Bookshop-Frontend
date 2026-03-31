import { sessions } from '../sessions';
import { getUserById, updateUser } from '../api';
import { ROLE } from '../constants';

export const addOrder = async (hash, orderData) => {
	const accessRoles = [ROLE.CLIENT];
	const access = await sessions.access(hash, accessRoles);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const session = await sessions.get(hash);
	const userId = session.user.id;
	const user = await getUserById(userId);
	const orders = user.orders || [];
	const orderId = Math.floor(100000 + Math.random() * 900000);
	const newOrder = { id: orderId, ...orderData };

	await updateUser(userId, { orders: [...orders, newOrder] });

	return {
		error: null,
		res: orderId,
	};
};
