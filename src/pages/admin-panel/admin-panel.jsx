import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { H2, PrivateContent, Button, Loader } from '../../components';
import { ProductsTable } from './components/products-table/products-table';
import { UsersTable } from './components/users-table/users-table';
import { checkAccess } from '../../utils';
import { selectUserRole } from '../../selectors';
import { ROLE } from '../../constants';
import { useServerRequest, useSearch } from '../../hooks';
import { PAGINATION_LIMIT } from '../../constants';
import { getLastPageFromLinks } from '../../utils';
import styles from './admin-panel.module.css';

export const AdminPanel = () => {
	const userRole = useSelector(selectUserRole);
	const [products, setProducts] = useState([]);
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [categories, setCategories] = useState([]);
	const [errorMessage, setErrorMessage] = useState(null);
	const [shouldUpdate, setShouldUpdate] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [page, setPage] = useState(1);
	const [view, setView] = useState('products');
	const [lastPage, setLastPage] = useState(1);
	const requestServer = useServerRequest();
	const { searchTitle, searchAuthor, onSearchTitle, onSearchAuthor, shouldSearch } =
		useSearch();

	useEffect(() => {
		setPage(1);
	}, [searchTitle, searchAuthor]);

	useEffect(() => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		setIsLoading(true);
		Promise.all([
			requestServer(
				'fetchProducts',
				searchTitle,
				searchAuthor,
				page,
				PAGINATION_LIMIT,
				undefined,
				undefined,
			),
			requestServer('fetchUsers'),
			requestServer('fetchRoles'),
			requestServer('fetchCategories'),
		]).then(([productsRes, usersRes, rolesRes, categoriesRes]) => {
			if (
				productsRes.error ||
				usersRes.error ||
				rolesRes.error ||
				categoriesRes.error
			) {
				setErrorMessage(
					productsRes.error ||
						usersRes.error ||
						rolesRes.error ||
						categoriesRes.error,
				);
				return;
			}
			const { products, links } = productsRes.res;
			setProducts(products);
			setLastPage(getLastPageFromLinks(links));
			setUsers(usersRes.res);
			setRoles(rolesRes.res.filter(({ id: roleId }) => roleId !== ROLE.GUEST));
			setCategories(categoriesRes.res);
			setIsLoading(false);
		});
	}, [requestServer, shouldUpdate, userRole, page, shouldSearch]);

	const onProductUpdate = (productId, updatedProduct) => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		const newProductData = { id: productId, ...updatedProduct };
		requestServer('saveProduct', newProductData).then((result) => {
			if (result.error) {
				setErrorMessage(result.error);
			} else {
				setShouldUpdate(!shouldUpdate);
			}
		});
	};

	const onUserRemove = (userId) => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		requestServer('removeUser', userId).then(() => {
			setShouldUpdate(!shouldUpdate);
		});
	};

	const onProductRemove = (productId) => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		requestServer('removeProduct', productId).then(() => {
			setShouldUpdate(!shouldUpdate);
		});
	};

	const onUserUpdateRole = (userId, newRoleId) => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		requestServer('updateUserRole', userId, newRoleId).then(() => {
			setShouldUpdate(!shouldUpdate);
		});
	};

	return (
		<PrivateContent access={[ROLE.ADMIN]} serverError={errorMessage}>
			<div className={styles.container}>
				<H2 className={styles.title}>Админ-панель</H2>
				<div className={styles.viewSwitcher}>
					<Button
						className={styles.switchButton}
						onClick={() => setView('products')}
					>
						Товары
					</Button>
					<Button
						className={styles.switchButton}
						onClick={() => setView('users')}
					>
						Пользователи
					</Button>
				</div>
				{view === 'products' && (
					<div className={styles.tableWrapper}>
						<ProductsTable
							products={products}
							onProductRemove={onProductRemove}
							onProductUpdate={onProductUpdate}
							page={page}
							setPage={setPage}
							lastPage={lastPage}
							onSearchAuthor={onSearchAuthor}
							onSearchTitle={onSearchTitle}
							searchAuthor={searchAuthor}
							searchTitle={searchTitle}
							categories={categories}
						/>
						{isLoading && (
							<div className={styles.loadingOverlay}>
								<Loader />
							</div>
						)}
					</div>
				)}
				{view === 'users' && (
					<UsersTable
						users={users}
						roles={roles}
						onUserRemove={onUserRemove}
						onUserUpdateRole={onUserUpdateRole}
					/>
				)}
			</div>
		</PrivateContent>
	);
};
