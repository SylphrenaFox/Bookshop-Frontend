import { Link } from 'react-router-dom';
import { ControlPanel, Logo } from './components';
import { Button } from '../button/button';
import styles from './header.module.css';

export const Header = () => {
	return (
		<header className={styles.header}>
			<div className={styles.left}>
				<Logo />
			</div>

			<div className={styles.center}>
				<div className={styles.tagline}>
					<Link to="/catalog" className={styles.link}>
						<Button>Каталог</Button>
					</Link>
				</div>
			</div>

			<div className={styles.right}>
				<ControlPanel />
			</div>
		</header>
	);
};
