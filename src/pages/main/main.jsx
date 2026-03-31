import { useState, useEffect, useRef } from 'react';
import { H2, Loader } from '../../components';
import { useServerRequest } from '../../hooks';
import { ProductCard } from '../catalog/components/product-card/product-card';
import styles from './main.module.css';

export const Main = () => {
	const [recommended, setRecommended] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [canScrollLeft, setCanScrollLeft] = useState(false);
	const [canScrollRight, setCanScrollRight] = useState(false);

	const requestServer = useServerRequest();
	const scrollRef = useRef(null);

	useEffect(() => {
		const loadRecommended = async () => {
			try {
				const { error, res } = await requestServer('fetchProducts');
				if (error || !res?.products?.length) {
					setRecommended([]);
					return;
				}
				const shuffled = [...res.products].sort(() => Math.random() - 0.5);
				setRecommended(shuffled.slice(0, 10));
			} finally {
				setIsLoading(false);
			}
		};
		loadRecommended();
	}, [requestServer]);

	useEffect(() => {
		const el = scrollRef.current;
		if (!el || isLoading || recommended.length === 0) {
			setCanScrollLeft(false);
			setCanScrollRight(false);
			return;
		}

		const handleScroll = () => {
			setCanScrollLeft(el.scrollLeft > 5);
			setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
		};

		el.addEventListener('scroll', handleScroll, { passive: true });
		const timer = setTimeout(handleScroll, 100);
		return () => {
			el.removeEventListener('scroll', handleScroll);
			clearTimeout(timer);
		};
	}, [isLoading, recommended.length]);

	const scrollLeft = () => {
		scrollRef.current?.scrollBy({ left: -243, behavior: 'smooth' });
	};

	const scrollRight = () => {
		scrollRef.current?.scrollBy({ left: 243, behavior: 'smooth' });
	};

	return (
		<div className={styles.mainContainer}>
			<div className={styles.recommendationsSection}>
				<H2>Подобрали для вас</H2>

				{isLoading ? (
					<Loader />
				) : (
					<div className={styles.carouselWrapper}>
						<button
							className={`${styles.scrollButton} ${styles.prev}`}
							onClick={scrollLeft}
							disabled={!canScrollLeft}
							aria-label="Предыдущие рекомендации"
						>
							←
						</button>

						<div ref={scrollRef} className={styles.scrollContainer}>
							{recommended.map((product) => (
								<div key={product.id} className={styles.scrollItem}>
									<ProductCard product={product} />
								</div>
							))}
						</div>

						<button
							className={`${styles.scrollButton} ${styles.next}`}
							onClick={scrollRight}
							disabled={!canScrollRight}
							aria-label="Следующие рекомендации"
						>
							→
						</button>
					</div>
				)}

				{!isLoading && recommended.length === 0 && (
					<p className={styles.emptyState}>Пока нет рекомендаций</p>
				)}
			</div>
			<div className={styles.aboutSection}>
				<H2 className={styles.aboutTitle}>О нашем магазине</H2>

				<div className={styles.aboutFlex}>
					<div className={styles.aboutContent}>
						<p>
							Добро пожаловать в{' '}
							<span className={styles.highlight}>Чтица-синица</span> —
							место, где каждая книга находит своего читателя.
						</p>
						<p>
							Более 15 000 наименований: художественная литература, научпоп,
							бизнес-книги, детская литература, редкие издания и самые
							свежие новинки.
						</p>
						<p>
							Быстрая доставка по всей России, удобная оплата, программа
							лояльности и возможность забрать заказ в одном из 12 пунктов
							выдачи.
						</p>
					</div>

					<img
						className={styles.aboutImage}
						src="/images/logo/logo.png"
						alt="Логотип магазина Чтица-синица"
					/>
				</div>
				<div className={styles.stats}>
					<div className={styles.stat}>
						<div className={styles.statNumber}>2 дня</div>
						<div className={styles.statLabel}>Доставка</div>
					</div>
					<div className={styles.stat}>
						<div className={styles.statNumber}>30 дней</div>
						<div className={styles.statLabel}>Гарантия возврата</div>
					</div>
					<div className={styles.stat}>
						<div className={styles.statNumber}>7/7</div>
						<div className={styles.statLabel}>Поддержка</div>
					</div>
				</div>
			</div>
		</div>
	);
};
