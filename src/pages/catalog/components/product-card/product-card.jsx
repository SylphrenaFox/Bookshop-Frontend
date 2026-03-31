import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../../../../bff/constants';
import { Button } from '../../../../components';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../../../actions/add-to-cart';
import styles from './product-card.module.css';

export const ProductCard = ({ product }) => {
	const dispatch = useDispatch();

	const handleAddToCart = (e) => {
		e.stopPropagation();
		e.preventDefault();
		dispatch(
			addToCart({
				productId: product.id,
				title: product.title,
				author: product.author,
				price: product.price,
			}),
		);
	};

	return (
		<>
			<Link to={`/product/${product.id}`} className={styles.card}>
				<img src={`${API_BASE_URL}${product.imageUrl}`} alt={product.title} />
				<h3>{product.price} руб.</h3>
				<h3 className={styles.title}>{product.title}</h3>
				<p>{product.author}</p>
				<Button onClick={handleAddToCart}>Купить</Button>
			</Link>
		</>
	);
};
