import { Input } from '../../../../components';
import styles from './sidebar.module.css';

export const Sidebar = ({
	onSearchTitle,

	onSearchAuthor,

	categories,
	category,
	setCategory,
	sort,
	setSort,
}) => {
	return (
		<div className={styles.sidebar}>
			<Input onChange={onSearchTitle} placeholder="Поиск по названию" />
			<Input onChange={onSearchAuthor} placeholder="Поиск по автору" />
			<ul className={styles.genreList}>
				<li
					onClick={() => setCategory('')}
					className={category === '' ? styles.active : ''}
				>
					Все жанры
				</li>
				{categories.map((cat) => (
					<li
						key={cat.id}
						onClick={() => setCategory(cat.id)}
						className={category === cat.id ? styles.active : ''}
					>
						{cat.name}
					</li>
				))}
			</ul>
			<button
				onClick={() => setSort(sort === 'asc' ? 'desc' : 'asc')}
				className={styles.sortButton}
			>
				Сортировка по цене ({sort === 'asc' ? '↑' : '↓'})
			</button>
		</div>
	);
};
