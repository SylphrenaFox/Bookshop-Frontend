import { useState } from 'react';
import { Icon } from '../../../../../../components';
import { TableRow } from '../../../data-table/table-row/table-row';
import styles from './user-row.module.css';

export const UserRow = ({
	email,
	id,
	registeredAt,
	roleId: userRoleId,
	roles,
	onUserRemove,
	onUserUpdateRole,
}) => {
	const [initialRoleId, setInitialRoleId] = useState(userRoleId);
	const [selectedRoleId, setSelectedRoleId] = useState(userRoleId);

	const onRoleChange = ({ target }) => {
		setSelectedRoleId(target.value);
	};

	const onRoleSave = (userId, newUserRoleId) => {
		onUserUpdateRole(userId, newUserRoleId);
		setInitialRoleId(newUserRoleId);
	};

	const isSaveButtonDisabled = Number(selectedRoleId) === Number(initialRoleId);

	return (
		<div className={styles.container}>
			<TableRow>
				<div className={styles.loginColumn}>{id}</div>
				<div className={styles.loginColumn}>{email}</div>
				<div className={styles.registeredAtColumn}>{registeredAt}</div>
				<div className={styles.roleColumn}>
					<select
						value={selectedRoleId}
						onChange={onRoleChange}
						className={styles.select}
					>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option key={roleId} value={roleId}>
								{roleName}
							</option>
						))}
					</select>
					<Icon
						id="fa-floppy-o"
						margin="0 0 0 10px"
						disabled={isSaveButtonDisabled}
						onClick={() => onRoleSave(id, selectedRoleId)}
					/>
				</div>
				<div className={styles.actionsColumn}>
					<Icon id="fa-trash-o" onClick={onUserRemove} />
				</div>
			</TableRow>
		</div>
	);
};
