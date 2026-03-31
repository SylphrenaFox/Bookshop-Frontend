import { transformUser } from '../transformers';

export const getUserById = async (id) =>
	fetch(`http://localhost:3003/users/${id}`)
		.then((response) => {
			if (!response.ok) {
				throw new Error('User not found');
			}
			return response.json();
		})
		.then((loadedUser) => loadedUser && transformUser(loadedUser));
