'use client';

import { Box, CircularProgress, Typography } from '@mui/material';

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 12,
        gap: 2,
      }}
    >
      <CircularProgress color="primary" size={48} />
      <Typography color="text.secondary">{message}</Typography>
    </Box>
  );
}
