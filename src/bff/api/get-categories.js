export const getCategories = async () =>
	fetch('http://localhost:3003/categories').then((res) => {
		if (res.status === 200) {
			return res.json();
		}
		const error = res.status === 404 ? 'Категории не найдены' : 'Ошибка сервера';
		return Promise.reject(error);
	});
