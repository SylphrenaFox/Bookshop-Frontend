import { Icon, Button } from '../../components';
import styles from './pagination.module.css';

export const Pagination = ({ page, setPage, lastPage }) => {
	const handlePageChange = (newPage) => {
		if (newPage >= 1 && newPage <= lastPage) {
			setPage(newPage);
		}
	};

	const renderPages = () => {
		const pages = [];

		const left = Math.max(1, page - 2);
		const right = Math.min(lastPage, page + 2);

		if (left > 1) {
			pages.push(
				<Button
					key={1}
					onClick={() => handlePageChange(1)}
					className={styles.pageButton}
				>
					1
				</Button>,
			);
		}

		if (left > 2) {
			pages.push(<span key="ellipsis-left">...</span>);
		}

		for (let i = left; i <= right; i++) {
			if (i === page) {
				pages.push(
					<span key={i} className={styles.currentPage}>
						{i}
					</span>,
				);
			} else {
				pages.push(
					<Button
						key={i}
						onClick={() => handlePageChange(i)}
						className={styles.pageButton}
					>
						{i}
					</Button>,
				);
			}
		}

		if (right < lastPage - 1) {
			pages.push(
				<span key="ellipsis-right" className={styles.ellipsis}>
					...
				</span>,
			);
		}

		if (right < lastPage) {
			pages.push(
				<Button
					key={lastPage}
					onClick={() => handlePageChange(lastPage)}
					className={styles.pageButton}
				>
					{lastPage}
				</Button>,
			);
		}

		return pages;
	};

	return (
		<div className={styles.pagination}>
			<Button
				disabled={page === 1}
				onClick={() => handlePageChange(1)}
				className={styles.navButton}
			>
				<Icon id="fa-angle-double-left" style={{ fontSize: '20px' }} />
			</Button>
			<Button
				disabled={page === 1}
				onClick={() => handlePageChange(page - 1)}
				className={styles.navButton}
			>
				<Icon id="fa-angle-left" style={{ fontSize: '20px' }} />
			</Button>
			{renderPages()}
			<Button
				disabled={page === lastPage}
				onClick={() => handlePageChange(page + 1)}
				className={styles.navButton}
			>
				<Icon id="fa-angle-right" style={{ fontSize: '20px' }} />
			</Button>
			<Button
				disabled={page === lastPage}
				onClick={() => handlePageChange(lastPage)}
				className={styles.navButton}
			>
				<Icon id="fa-angle-double-right" style={{ fontSize: '20px' }} />
			</Button>
		</div>
	);
};
