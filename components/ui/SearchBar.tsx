'use client';

import { TextField, InputAdornment, Box, Chip, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  resultCount,
  placeholder = 'Search...',
}: SearchBarProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        mb: 4,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'grey.200',
      }}
    >
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        variant="outlined"
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            backgroundColor: 'grey.50',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
            '&.Mui-focused': {
              backgroundColor: 'white',
            },
          },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          },
        }}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
        <Chip
          label={`${resultCount} Pokemon`}
          size="small"
          color="primary"
          variant="outlined"
        />
        {value && (
          <Chip
            label={`Searching: "${value}"`}
            size="small"
            onDelete={() => onChange('')}
          />
        )}
      </Box>
    </Paper>
  );
}
