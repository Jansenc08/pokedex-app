import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Pokemon, PokemonState, PokemonListResponse } from '@/types';
import { getPokemonApiUrl } from '@/lib';

const initialState: PokemonState = {
  list: [],
  selectedPokemon: null,
  isLoading: false,
  error: null,
};

// Fetches all Pokemon once, then we filter/paginate client-side
// This keeps search and pagination instant after initial load
export const fetchPokemonList = createAsyncThunk<
  Pokemon[],
  void,
  { rejectValue: string }
>('pokemon/fetchPokemonList', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(getPokemonApiUrl());

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PokemonListResponse = await response.json();
    return data.results;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch Pokemon';
    return rejectWithValue(message);
  }
});

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setSelectedPokemon: (state, action: PayloadAction<Pokemon | null>) => {
      state.selectedPokemon = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  // createAsyncThunk auto-generates pending/fulfilled/rejected actions
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemonList.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPokemonList.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchPokemonList.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'An unknown error occurred';
      });
  },
});

export const { setSelectedPokemon, clearError } = pokemonSlice.actions;
export default pokemonSlice.reducer;
