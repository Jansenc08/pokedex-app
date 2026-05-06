'use client';

import { Grid } from '@mui/material';
import { Pokemon } from '@/types';
import { EmptyState } from '@/components/ui';
import PokemonCard from './PokemonCard';

interface PokemonGridProps {
  pokemon: Pokemon[];
}

export default function PokemonGrid({ pokemon }: PokemonGridProps) {
  if (pokemon.length === 0) {
    return <EmptyState />;
  }

  return (
    <Grid container spacing={{ xs: 2, sm: 3, md: 3 }}>
      {pokemon.map((p) => (
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={p.name}>
          <PokemonCard pokemon={p} />
        </Grid>
      ))}
    </Grid>
  );
}
