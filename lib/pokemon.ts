const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';
const POKEMON_SPRITES_BASE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

// PokeAPI returns URLs like "https://pokeapi.co/api/v2/pokemon/25/" - we just need the ID
export function getPokemonIdFromUrl(url: string): string {
  const segments = url.split('/').filter(Boolean);
  return segments[segments.length - 1];
}

export function getPokemonImageUrl(id: string | number): string {
  return `${POKEMON_SPRITES_BASE_URL}/other/official-artwork/${id}.png`;
}

export function formatPokemonId(id: string | number): string {
  return String(id).padStart(3, '0');
}

export function getPokemonApiUrl(limit: number = 1000): string {
  return `${POKEAPI_BASE_URL}/pokemon?limit=${limit}`;
}
