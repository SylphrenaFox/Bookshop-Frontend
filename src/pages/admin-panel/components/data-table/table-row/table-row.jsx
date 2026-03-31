import styles from './table-row.module.css';

export const TableRow = ({ children }) => (
	<div className={styles.container}>{children}</div>
);
