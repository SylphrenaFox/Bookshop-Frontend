import styles from './icon.module.css';

export const Icon = ({ id, ...props }) => (
	<div className={styles.icon} {...props}>
		<i className={`fa ${id}`}></i>
	</div>
);
