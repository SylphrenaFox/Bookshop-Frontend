import { useState } from 'react';
import { H2, Button, Error, Input, Icon } from '../../../../components';
import { ProductsRow } from './components';
import { TableRow } from '../data-table/table-row/table-row';
import { Pagination } from '../../../../components/pagination/pagination';
import styles from './products-table.module.css';

export const ProductsTable = ({
	products,
	onProductRemove,
	onProductUpdate,
	page,
	setPage,
	lastPage,
	onSearchAuthor,
	onSearchTitle,
	categories,
}) => {
	const [isAdding, setIsAdding] = useState(false);
	const [newTitle, setNewTitle] = useState('');
	const [newAuthor, setNewAuthor] = useState('');
	const [newPublisher, setNewPublisher] = useState('');
	const [newImageUrl, setNewImageUrl] = useState('');
	const [newDescription, setNewDescription] = useState('');
	const [newPrice, setNewPrice] = useState('');
	const [newCategoryIds, setNewCategoryIds] = useState([]);
	const [newStock, setNewStock] = useState('');
	const [error, setError] = useState('');

	const handleAddClick = () => {
		setIsAdding(true);
		setError('');
	};

	const handleSave = () => {
		if (!newTitle || !newAuthor) {
			setError('Заполните обязательные поля "Название" и "Автор"');
			return;
		}
		const newProductData = {
			title: newTitle,
			author: newAuthor,
			publisher: newPublisher,
			imageUrl: newImageUrl,
			description: newDescription,
			price: parseFloat(newPrice) || 0,
			categoryIds: newCategoryIds,
			stock: parseInt(newStock) || 0,
		};
		onProductUpdate('', newProductData);
		setIsAdding(false);
		setNewTitle('');
		setNewAuthor('');
		setNewPublisher('');
		setNewImageUrl('');
		setNewDescription('');
		setNewPrice('');
		setNewCategoryIds([]);
		setNewStock('');
	};

	const handleCancel = () => {
		setIsAdding(false);
		setNewTitle('');
		setNewAuthor('');
		setNewPublisher('');
		setNewImageUrl('');
		setNewDescription('');
		setNewPrice('');
		setNewCategoryIds([]);
		setNewStock('');
	};

	const handleCategoryChange = (e) => {
		const selected = Array.from(e.target.selectedOptions, (option) =>
			parseInt(option.value),
		);
		setNewCategoryIds(selected);
	};

	return (
		<div className={styles.container}>
			<H2 className={styles.title}>Товары</H2>
			<Button className={styles.button} onClick={handleAddClick}>
				Добавить товар
			</Button>
			{isAdding && (
				<div className={styles.addForm}>
					<Input
						value={newTitle}
						onChange={(e) => setNewTitle(e.target.value)}
						placeholder="Название"
						required
					/>
					<Input
						value={newAuthor}
						onChange={(e) => setNewAuthor(e.target.value)}
						placeholder="Автор"
						required
					/>
					<Input
						value={newPublisher}
						onChange={(e) => setNewPublisher(e.target.value)}
						placeholder="Издатель"
					/>
					<Input
						value={newImageUrl}
						onChange={(e) => setNewImageUrl(e.target.value)}
						placeholder="URL обложки"
					/>
					<textarea
						value={newDescription}
						onChange={(e) => setNewDescription(e.target.value)}
						placeholder="Описание"
						rows={4}
						className={styles.textarea}
					/>
					<Input
						type="number"
						value={newPrice}
						onChange={(e) => setNewPrice(e.target.value)}
						placeholder="Цена"
					/>
					<select
						multiple
						value={newCategoryIds}
						onChange={handleCategoryChange}
						className={styles.categorySelect}
					>
						{categories.map((cat) => (
							<option key={cat.id} value={cat.id}>
								{cat.name}
							</option>
						))}
					</select>
					<Input
						type="number"
						value={newStock}
						onChange={(e) => setNewStock(e.target.value)}
						placeholder="Количество"
					/>
					<div className={styles.actions}>
						<Icon
							id="fa-floppy-o"
							onClick={handleSave}
							style={{ fontSize: '25px' }}
						/>
						<Icon
							id="fa-times"
							style={{ fontSize: '25px' }}
							onClick={handleCancel}
						/>
					</div>
				</div>
			)}
			{error && <p className={styles.error}>{error}</p>}
			<div className={styles.searchContainer}>
				<Input onChange={onSearchTitle} placeholder="Поиск по названию" />
				<Input onChange={onSearchAuthor} placeholder="Поиск по автору" />
			</div>
			<div className={styles.table}>
				<TableRow>
					<div className={styles.nameColumn}>Название</div>
					<div className={styles.nameColumn}>Автор</div>
					<div className={styles.nameColumn}>Издатель</div>
					<div className={styles.nameColumn}>Обложка</div>
					<div className={styles.nameColumn}>Описание</div>
					<div className={styles.priceColumn}>Цена</div>
					<div className={styles.nameColumn}>Категория</div>
					<div className={styles.quantityColumn}>Количество</div>
					<div className={styles.actionsColumn}></div>
				</TableRow>
				{products.map((product) => (
					<ProductsRow
						key={product.id}
						id={product.id}
						title={product.title}
						author={product.author}
						publisher={product.publisher}
						imageUrl={product.imageUrl || ''}
						description={product.description}
						price={product.price || 0}
						categoryId={product.categoryId}
						stock={product.stock || 0}
						onProductRemove={onProductRemove}
						onProductUpdate={onProductUpdate}
					/>
				))}
			</div>
			<Pagination page={page} setPage={setPage} lastPage={lastPage} />
		</div>
	);
};
