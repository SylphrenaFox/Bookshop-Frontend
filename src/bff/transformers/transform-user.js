export const transformUser = (dbUser) => ({
	id: dbUser.id,
	email: dbUser.email,
	password: dbUser.password,
	registeredAt: dbUser.registered_at,
	roleId: dbUser.role_id,
	name: dbUser.name || null,
	orders: dbUser.orders || [],
});
