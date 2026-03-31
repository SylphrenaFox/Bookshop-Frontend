import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { selectCategories } from '../../selectors';
import { Loader, Pagination } from '../../components';
import { loadCategoriesAsync } from '../../actions/load-categories-async';
import { getLastPageFromLinks } from '../../utils';
import { PAGINATION_LIMIT } from '../../constants';
import { useServerRequest, useSearch } from '../../hooks';
import { Sidebar } from './components/sidebar/sidebar';
import { ProductCard } from './components/product-card/product-card';
import styles from './catalog.module.css';

export const Catalog = () => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const { searchTitle, searchAuthor, onSearchTitle, onSearchAuthor, shouldSearch } =
		useSearch();
	const [products, setProducts] = useState([]);
	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const [isLoading, setIsLoading] = useState(true);
	const categories = useSelector(selectCategories);
	const [category, setCategory] = useState('');
	const [sort, setSort] = useState('asc');
	const [searchParams] = useSearchParams();

	useEffect(() => {
		dispatch(loadCategoriesAsync());
	}, [dispatch]);

	useEffect(() => {
		const paramCategory = searchParams.get('category');
		if (paramCategory) {
			setCategory(paramCategory);
		}
	}, [searchParams]);
	useEffect(() => {
		setPage(1);
	}, [searchTitle, searchAuthor, category, sort]);

	useEffect(() => {
		setIsLoading(true);
		requestServer(
			'fetchProducts',
			searchTitle,
			searchAuthor,
			page,
			PAGINATION_LIMIT,
			category,
			`price_${sort}`,
		).then(({ res: { products, links } }) => {
			setProducts(products);
			setIsLoading(false);
			setLastPage(getLastPageFromLinks(links));
		});
	}, [requestServer, page, shouldSearch, category, sort]);

	return (
		<div className={styles.container}>
			<Sidebar
				onSearchTitle={onSearchTitle}
				onSearchAuthor={onSearchAuthor}
				categories={categories}
				category={category}
				setCategory={setCategory}
				sort={sort}
				setSort={setSort}
			/>
			<div className={styles.main}>
				{isLoading ? (
					<Loader />
				) : (
					<div className={styles.grid}>
						{products.map((product) => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				)}
				{lastPage > 1 && products.length > 0 && (
					<Pagination page={page} setPage={setPage} lastPage={lastPage} />
				)}
			</div>
		</div>
	);
};
