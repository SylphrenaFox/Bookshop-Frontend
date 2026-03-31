import { H2 } from '../h2/h2';
import styles from './error.module.css';

export const Error = ({ error }) => {
	return error ? (
		<div className={styles.error}>
			<H2>Ошибка</H2>
			<div>{error}</div>
		</div>
	) : null;
};
