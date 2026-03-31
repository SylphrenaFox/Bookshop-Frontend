import { getUserById } from '../api';
import { sessions } from '../sessions';
import { ROLE } from '../constants';

export const fetchUser = async (hash) => {
	if (!hash) {
		return { error: 'Сессия недействительна', res: null };
	}

	const access = await sessions.access(hash, [ROLE.CLIENT]);
	if (!access) {
		return { error: 'Доступ запрещён. Только для клиентов', res: null };
	}

	const sessionsRes = await fetch(
		`http://localhost:3003/sessions?hash=${encodeURIComponent(hash)}`,
	);
	const sessionsList = await sessionsRes.json();
	const sessionData = sessionsList[0];

	if (!sessionData?.user?.id) {
		return { error: 'Не удалось получить ID пользователя', res: null };
	}

	const user = await getUserById(sessionData.user.id);

	if (!user) {
		return { error: 'Пользователь не найден', res: null };
	}

	const { password, ...safeUser } = user;

	return {
		error: null,
		res: safeUser,
	};
};
