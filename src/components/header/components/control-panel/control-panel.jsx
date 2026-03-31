import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Icon } from '../../../../components';
import { ROLE } from '../../../../constants';
import {
	selectUserRole,
	selectUserLogin,
	selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';
import { checkAccess } from '../../../../utils';
import styles from './control-panel.module.css';

export const ControlPanel = () => {
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	const onLogout = () => {
		dispatch(logout(session));
		sessionStorage.removeItem('userData');
	};

	const isAdmin = checkAccess([ROLE.ADMIN], roleId);
	const isClient = checkAccess([ROLE.CLIENT], roleId);

	return (
		<div className={styles.container}>
			<div className={styles.rightAligned}>
				{roleId === ROLE.GUEST ? (
					<Link to="/login" className={styles.link}>
						Войти
					</Link>
				) : (
					<>
						<span className={styles.link}>{login}</span>
						<button onClick={onLogout} className={styles.link}>
							Выйти
						</button>
					</>
				)}
			</div>

			<div className={styles.rightAligned}>
				{isClient && (
					<>
						<Link to="/profile" className={styles.catalogButtonLink}>
							Личный кабинет
						</Link>

						<Link to="/cart" className={styles.iconWrapper}>
							<Icon
								id="fa-shopping-cart"
								style={{ fontSize: '25px', marginBottom: '5px' }}
							/>
						</Link>
					</>
				)}

				{isAdmin && (
					<Link to="/admin" className={styles.link}>
						Админ-панель
					</Link>
				)}
			</div>
		</div>
	);
};
