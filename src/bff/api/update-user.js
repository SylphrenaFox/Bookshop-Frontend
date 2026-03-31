export const updateUser = (userId, updates) =>
	fetch(`http://localhost:3003/users/${userId}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify(updates),
	}).then((loadedUser) => loadedUser.json());
