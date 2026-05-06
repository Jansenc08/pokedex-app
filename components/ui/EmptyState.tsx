'use client';

import { Paper, Typography } from '@mui/material';
import CatchingPokemonIcon from '@mui/icons-material/CatchingPokemon';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = 'No Pokemon found',
  description = 'Try adjusting your search terms',
}: EmptyStateProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        py: 8,
        px: 4,
        textAlign: 'center',
        backgroundColor: 'grey.50',
        borderRadius: 3,
      }}
    >
      <CatchingPokemonIcon sx={{ fontSize: 64, color: 'grey.300', mb: 2 }} />
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Paper>
  );
}
