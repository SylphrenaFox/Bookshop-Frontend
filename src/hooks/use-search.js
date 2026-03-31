import { useState, useMemo } from 'react';
import { debounce } from '../utils/debounce';

export const useSearch = () => {
	const [searchTitle, setSearchTitle] = useState('');
	const [searchAuthor, setSearchAuthor] = useState('');
	const [shouldSearch, setShouldSearch] = useState(false);

	const startDelayedSearch = useMemo(
		() => debounce(() => setShouldSearch((prev) => !prev), 2000),
		[],
	);

	const onSearchTitle = ({ target }) => {
		setSearchTitle(target.value);
		startDelayedSearch();
	};

	const onSearchAuthor = ({ target }) => {
		setSearchAuthor(target.value);
		startDelayedSearch();
	};

	return {
		searchTitle,
		searchAuthor,
		onSearchTitle,
		onSearchAuthor,
		shouldSearch,
		setSearchTitle,
		setSearchAuthor,
	};
};
