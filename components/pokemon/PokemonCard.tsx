'use client';

import { useState } from 'react';
import { Card, CardContent, Box, Typography, Skeleton } from '@mui/material';
import Image from 'next/image';
import { Pokemon } from '@/types';
import { getPokemonIdFromUrl, getPokemonImageUrl, formatPokemonId } from '@/lib';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const id = getPokemonIdFromUrl(pokemon.url);
  const imageUrl = getPokemonImageUrl(id);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        border: '1px solid',
        borderColor: 'grey.200',
        boxShadow: 'none',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
          borderColor: 'primary.light',
          '& .pokemon-image': {
            transform: 'scale(1.1)',
          },
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: { xs: 120, sm: 140, md: 160 },
          background: 'linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          p: 2,
        }}
      >
        {/* Skeleton while image loads - prevents layout shift */}
        {isLoading && (
          <Skeleton
            variant="rounded"
            animation="wave"
            sx={{
              position: 'absolute',
              width: '70%',
              height: '70%',
              borderRadius: 2,
            }}
          />
        )}
        <Box
          className="pokemon-image"
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transition: 'transform 0.3s ease',
            opacity: isLoading ? 0 : 1,
          }}
        >
          <Image
            src={imageUrl}
            alt={pokemon.name}
            fill
            sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 20vw"
            style={{ objectFit: 'contain' }}
            onLoad={() => setIsLoading(false)}
            unoptimized
          />
        </Box>
      </Box>
      <CardContent
        sx={{
          flexGrow: 1,
          textAlign: 'center',
          py: { xs: 1.5, sm: 2 },
          px: { xs: 1, sm: 2 },
        }}
      >
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            color: 'grey.400',
            fontSize: { xs: '0.65rem', sm: '0.75rem' },
            letterSpacing: 1,
          }}
        >
          #{formatPokemonId(id)}
        </Typography>
        <Typography
          variant="h6"
          component="h2"
          sx={{
            textTransform: 'capitalize',
            fontWeight: 700,
            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
            lineHeight: 1.3,
            mt: 0.5,
          }}
        >
          {pokemon.name}
        </Typography>
      </CardContent>
    </Card>
  );
}
