import { Link } from 'react-router-dom';
import styles from './logo.module.css';

export const Logo = () => (
	<Link to="/" className={styles.logoLink}>
		<img
			src="/images/logo/logo.png"
			alt="Чтица-синица"
			className={styles.logoImage}
		/>
		<div className={styles.logoTextContainer}>
			<div className={styles.largeText}>Книжный магазин</div>
			<div className={styles.smallText}>Чтица-синица</div>
		</div>
	</Link>
);
