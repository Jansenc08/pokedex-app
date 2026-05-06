'use client';

import { Container, Typography, Box, Paper } from '@mui/material';
import CatchingPokemonIcon from '@mui/icons-material/CatchingPokemon';

export default function Header() {
  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: 'primary.main',
        color: 'white',
        py: { xs: 4, md: 6 },
        mb: 4,
        borderRadius: 0,
      }}
    >
      <Container maxWidth="xl" sx={{ textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 1 }}>
          <CatchingPokemonIcon sx={{ fontSize: { xs: 36, md: 48 } }} />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            }}
          >
            Pokedex
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ opacity: 0.9, fontSize: { xs: '0.9rem', md: '1rem' } }}
        >
          Discover and explore all Pokemon
        </Typography>
      </Container>
    </Paper>
  );
}
