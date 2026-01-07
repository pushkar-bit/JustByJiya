import { useSearchParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';

export const useSearchFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [debouncedQuery, setDebouncedQuery] = useState(searchParams.get('q') || '');

    // Debounce logic for search query
    useEffect(() => {
        const handler = setTimeout(() => {
            const q = searchParams.get('q') || '';
            setDebouncedQuery(q);
        }, 300);

        return () => clearTimeout(handler);
    }, [searchParams]);

    const setFilter = useCallback((name, value) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (!value || value === 'all' || (Array.isArray(value) && value.length === 0)) {
                next.delete(name);
            } else {
                next.set(name, Array.isArray(value) ? value.join(',') : value);
            }
            return next;
        }, { replace: true });
    }, [setSearchParams]);

    const getFilter = useCallback((name, defaultValue = '') => {
        const val = searchParams.get(name);
        if (!val) return defaultValue;
        if (name === 'cats' || name === 'stock') return val.split(',');
        return val;
    }, [searchParams]);

    const filters = {
        query: searchParams.get('q') || '',
        categories: getFilter('cats', []),
        priceRange: getFilter('price', '0-5000').split('-').map(Number),
        sortBy: getFilter('sort', 'recommended'),
        stock: getFilter('stock', []),
        minRating: Number(getFilter('rating', '0')),
    };

    return {
        filters,
        setFilter,
        debouncedQuery,
        clearAll: () => setSearchParams({}),
    };
};
