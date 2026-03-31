import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../../bff';
import { Input, Button, Error, H2 } from '../../components';
import { useResetForm } from '../../hooks';
import { setUser } from '../../actions';
import { selectUserRole } from '../../selectors';
import { ROLE } from '../../constants';
import styles from './authorization.module.css';

const authFormSchema = yup.object().shape({
	email: yup
		.string()
		.required('Email обязателен')
		.email('Некорректный формат email')
		.max(255, 'Email не должен превышать 255 символов')
		.min(5, 'Email должен содержать минимум 5 символов')
		.matches(
			/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
			'Email может содержать только латинские буквы, цифры, точки, дефисы и символы _%+-',
		)
		.test(
			'no-leading-trailing-dot',
			'Email не должен начинаться или заканчиваться точкой',
			(value) => value && !value.startsWith('.') && !value.endsWith('.'),
		)
		.test(
			'no-consecutive-dots',
			'Email не должен содержать последовательные точки',
			(value) => value && !value.includes('..'),
		),
	password: yup
		.string()
		.required('Введите пароль')
		.matches(/^[\w#%]+$/, 'Неверный пароль. Допускаются буквы, цифры и знаки #, %')
		.min(6, 'Неверно заполнен пароль. Должно быть минимум 6 символа')
		.max(30, 'Неверно заполнен пароль. Максимум должно быть 30 символов'),
});

export const Authorization = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
	});

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();

	const roleId = useSelector(selectUserRole);

	useResetForm(reset);

	const onSubmit = ({ email, password }) => {
		server.authorize(email, password).then(({ error, res }) => {
			if (error) {
				setServerError(`Ошибка запроса:' ${error}`);
				return;
			}
			dispatch(setUser(res));
			sessionStorage.setItem('userData', JSON.stringify(res));
		});
	};
	const formError = errors?.email?.message || errors?.password?.message;
	const errorMessage = formError || serverError;

	if (roleId !== ROLE.GUEST) return <Navigate to="/" />;

	return (
		<div className={styles.container}>
			<H2>Авторизация</H2>
			<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholder="Введите email"
					{...register('email', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Введите пароль"
					{...register('password', { onChange: () => setServerError(null) })}
				/>
				<Button
					style={{ margin: ' 10px 0px 10px 0px' }}
					type="submit"
					disabled={!!formError}
				>
					Авторизоваться
				</Button>
				{errorMessage && <p className={styles.error}>{errorMessage}</p>}
				<Link to="/register" className={styles.link}>
					Зарегистрироваться
				</Link>
			</form>
		</div>
	);
};
