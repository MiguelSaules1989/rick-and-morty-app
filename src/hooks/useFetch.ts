import { useState, useCallback } from 'react';
import axios from 'axios';
export function useFetch<T>() {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<boolean>(false);
	const [loading, setLoading] = useState<boolean>(true);
	const getData = useCallback(async (url: string) => {
		try {
			setLoading(true);
			setError(false);
			const response = await axios.get<T>(url);
			setData(response.data);
		} catch (err) {
			console.error('❌ Error fetching data:', err);
			setError(true);
		} finally {
			setLoading(false);
		}
	}, []);
	return { data, error, loading, getData };
}
