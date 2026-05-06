'use client';

import { useEffect, useState, useMemo } from 'react';
import { Container, Box, Alert, Pagination } from '@mui/material';
import { useAppDispatch, useAppSelector, fetchPokemonList } from '@/redux';
import { Header, SearchBar, LoadingSpinner, PokemonGrid } from '@/components';
import { ITEMS_PER_PAGE } from '@/lib';

export default function Home() {
  const dispatch = useAppDispatch();
  const { list, isLoading, error } = useAppSelector((state) => state.pokemon);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  // Only fetch if we don't have data yet (persists across navigations)
  useEffect(() => {
    if (list.length === 0) {
      dispatch(fetchPokemonList());
    }
  }, [dispatch, list.length]);

  // Filter runs on cached data - no API call needed
  const filteredPokemon = useMemo(() => {
    if (!searchQuery.trim()) return list;
    const query = searchQuery.toLowerCase();
    return list.filter((pokemon) => pokemon.name.toLowerCase().includes(query));
  }, [list, searchQuery]);

  const totalPages = Math.ceil(filteredPokemon.length / ITEMS_PER_PAGE);

  // Paginate the filtered results
  const paginatedPokemon = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    return filteredPokemon.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPokemon, page]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1); // Reset to first page when search changes
  };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'grey.50' }}>
      <Header />

      <Container maxWidth="xl" sx={{ pb: 6 }}>
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          resultCount={filteredPokemon.length}
          placeholder="Search Pokemon by name..."
        />

        {isLoading && <LoadingSpinner message="Loading Pokemon..." />}

        {error && (
          <Alert severity="error" sx={{ borderRadius: 2, mb: 4 }}>
            {error}
          </Alert>
        )}

        {!isLoading && !error && (
          <>
            <PokemonGrid pokemon={paginatedPokemon} />
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                  sx={{
                    '& .MuiPaginationItem-root': {
                      fontWeight: 600,
                    },
                  }}
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
