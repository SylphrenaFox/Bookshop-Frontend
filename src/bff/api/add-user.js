import { generateDate } from '../utils';

export const addUser = (email, password) =>
	fetch('http://localhost:3003/users', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			email,
			password,
			registered_at: generateDate(),
			role_id: 2,
		}),
	}).then((createdUser) => createdUser.json());
