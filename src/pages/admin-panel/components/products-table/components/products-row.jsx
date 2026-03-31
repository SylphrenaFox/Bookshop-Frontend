import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Icon } from '../../../../../components';
import { TableRow } from '../../data-table/table-row/table-row';
import { CLOSE_MODAL, openModal } from '../../../../../actions';
import styles from './products-row.module.css';

export const ProductsRow = ({
	id,
	title,
	author,
	publisher,
	imageUrl,
	description,
	price,
	categoryId,
	stock,
	onProductUpdate,
	onProductRemove,
}) => {
	const [isEditing, setIsEditing] = useState(false);
	const initialData = {
		title,
		author,
		publisher,
		imageUrl,
		description,
		price,
		categoryId,
		stock,
	};
	const [editedData, setEditedData] = useState(initialData);
	const dispatch = useDispatch();

	const startEditing = () => {
		setEditedData(initialData);
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setEditedData(initialData);
		setIsEditing(false);
	};

	const saveChanges = () => {
		onProductUpdate(id, editedData);
		setIsEditing(false);
	};

	const handleChange = (field, value) => {
		setEditedData((prev) => ({ ...prev, [field]: value }));
	};

	const handleDeleteClick = () => {
		dispatch(
			openModal({
				text: 'Действительно удалить товар?',
				onConfirm: () => {
					onProductRemove(id);
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};

	return (
		<div className={styles.container}>
			<TableRow>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							value={editedData.title}
							onChange={(e) => handleChange('title', e.target.value)}
						/>
					) : (
						title
					)}
				</div>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							value={editedData.author}
							onChange={(e) => handleChange('author', e.target.value)}
						/>
					) : (
						author
					)}
				</div>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							value={editedData.publisher}
							onChange={(e) => handleChange('publisher', e.target.value)}
						/>
					) : (
						publisher
					)}
				</div>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							value={editedData.imageUrl}
							onChange={(e) => handleChange('imageUrl', e.target.value)}
						/>
					) : (
						<img
							src={imageUrl || '/placeholder.jpg'}
							alt={title}
							className={styles.cover}
						/>
					)}
				</div>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<textarea
							className={styles.textarea}
							rows={3}
							value={editedData.description}
							onChange={(e) => handleChange('description', e.target.value)}
						/>
					) : (
						description
					)}
				</div>
				<div className={styles.priceColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							type="number"
							value={editedData.price}
							onChange={(e) =>
								handleChange('price', Number(e.target.value) || 0)
							}
						/>
					) : (
						price
					)}
				</div>
				<div className={styles.nameColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							type="number"
							value={editedData.categoryId}
							onChange={(e) =>
								handleChange('categoryId', Number(e.target.value) || 1)
							}
						/>
					) : (
						categoryId
					)}
				</div>
				<div className={styles.quantityColumn}>
					{isEditing ? (
						<input
							className={styles.input}
							type="number"
							value={editedData.stock}
							onChange={(e) =>
								handleChange('stock', Number(e.target.value) || 0)
							}
						/>
					) : (
						stock
					)}
				</div>
				<div className={styles.actionsColumn}>
					{isEditing ? (
						<>
							<Icon
								id="fa-floppy-o"
								style={{ fontSize: '20px' }}
								onClick={saveChanges}
								title="Сохранить"
							/>
							<Icon
								id="fa-undo"
								style={{ fontSize: '20px' }}
								onClick={cancelEditing}
								title="Отмена"
							/>
						</>
					) : (
						<Icon
							id="fa-pencil-square-o"
							style={{ fontSize: '20px' }}
							onClick={startEditing}
							title="Редактировать"
						/>
					)}
					<Icon
						id="fa-trash-o"
						style={{ fontSize: '20px', marginTop: '-1px' }}
						onClick={handleDeleteClick}
						title="Удалить"
					/>
				</div>
			</TableRow>
		</div>
	);
};
