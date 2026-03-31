import { H2 } from '../../../../components';
import { UserRow } from './components';
import { TableRow } from '../data-table/table-row/table-row';
import styles from './users-table.module.css';

export const UsersTable = ({ users, roles, onUserRemove, onUserUpdateRole }) => {
	return (
		<div className={styles.container}>
			<H2 className={styles.title}>Пользователи</H2>
			<div className={styles.table}>
				<TableRow>
					<div className={styles.loginColumn}>Id</div>
					<div className={styles.loginColumn}>Email</div>
					<div className={styles.registeredAtColumn}>Дата регистрации</div>
					<div className={styles.roleColumn}>Роль</div>
					<div className={styles.actionsColumn}></div>
				</TableRow>
				{users.map(({ id, email, registeredAt, roleId }) => (
					<UserRow
						key={id}
						id={id}
						email={email}
						registeredAt={registeredAt}
						roleId={roleId}
						roles={roles}
						onUserRemove={() => onUserRemove(id)}
						onUserUpdateRole={onUserUpdateRole}
					/>
				))}
			</div>
		</div>
	);
};
