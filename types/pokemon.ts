// Pokemon types - shared across the app

export interface Pokemon {
  name: string;
  url: string; // URL contains the Pokemon ID (e.g., /pokemon/25/)
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonState {
  list: Pokemon[];
  selectedPokemon: Pokemon | null;
  isLoading: boolean;
  error: string | null;
}
