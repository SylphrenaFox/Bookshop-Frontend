import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useServerRequest } from '../../hooks';
import { API_BASE_URL } from '../../bff/constants';
import { addToCart } from '../../actions/add-to-cart';
import { loadCategoriesAsync } from '../../actions';
import { Button, Error, Icon, Loader } from '../../components';
import { selectCategories, selectCartItems } from '../../selectors';
import styles from './product-page.module.css';

export const ProductPage = () => {
	const { id } = useParams();
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const categories = useSelector(selectCategories);
	const cartItems = useSelector(selectCartItems);

	const [product, setProduct] = useState(null);
	const [categoryName, setCategoryName] = useState('');
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	const isInCart = cartItems.some((item) => item.productId === Number(id));

	useEffect(() => {
		dispatch(loadCategoriesAsync());
	}, [dispatch]);

	useEffect(() => {
		setIsLoading(true);
		requestServer('fetchProduct', id)
			.then(({ res }) => {
				setProduct(res);
				const category = categories.find((c) => c.id === res.categoryId);
				if (category) {
					setCategoryName(category.name);
				}
				setIsLoading(false);
			})
			.catch((err) => {
				setError(err.message);
				setIsLoading(false);
			});
	}, [requestServer, id, categories]);

	const handleButtonClick = () => {
		if (!isInCart) {
			dispatch(
				addToCart({
					productId: product.id,
					title: product.title,
					author: product.author,
					price: product.price,
				}),
			);
		} else {
			navigate('/cart');
		}
	};

	const inStock = product?.stock > 0;

	return (
		<div className={styles.pageContainer}>
			{isLoading ? (
				<Loader />
			) : error ? (
				<Error message={error} />
			) : !product ? (
				<div>Продукт не найден</div>
			) : (
				<>
					<div className={styles.breadcrumbs}>
						<Link to="/catalog" className={styles.breadcrumbLink}>
							Каталог
						</Link>
						{product.categoryId && categoryName && (
							<>
								<span className={styles.breadcrumbSeparator}> / </span>
								<Link
									to={`/catalog?category=${product.categoryId}`}
									className={styles.breadcrumbLink}
								>
									{categoryName}
								</Link>
							</>
						)}
					</div>

					<div className={styles.container}>
						<div className={styles.leftSide}>
							<img
								src={`${API_BASE_URL}${product.imageUrl}`}
								alt={product.title}
								className={styles.coverImage}
							/>
						</div>

						<div className={styles.rightSide}>
							<div className={styles.infoSection}>
								<h1 className={styles.title}>{product.title}</h1>
								<h2 className={styles.author}>Автор: {product.author}</h2>
								<p className={styles.details}>
									Издательство: {product.publisher}
								</p>
								<p className={styles.details}>Жанр: {categoryName}</p>
								<p className={styles.annotation}>{product.description}</p>
							</div>

							<div className={styles.buySection}>
								<h3 className={styles.price}>{product.price} руб.</h3>

								<div className={styles.stockInfo}>
									{inStock ? (
										<>
											<Icon id="fa-check" />В наличии
										</>
									) : (
										<>
											<Icon id="fa-times" />
											Нет в наличии
										</>
									)}
								</div>

								<Button
									className={`${styles.buyButton} ${isInCart ? styles.checkoutButton : ''}`}
									onClick={handleButtonClick}
									disabled={!inStock}
								>
									<Icon
										id="fa-shopping-cart"
										style={{ fontSize: '25px', marginRight: '5px' }}
									/>
									{isInCart ? 'Оформить' : 'Купить'}
								</Button>
							</div>
						</div>
					</div>
				</>
			)}
		</div>
	);
};
