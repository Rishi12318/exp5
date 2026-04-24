import { Box, FormControlLabel, Switch, TextField } from '@mui/material'

function FilterBar({ query, onQueryChange, favoritesOnly, onFavoritesOnlyChange }) {
  return (
    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' }, mb: 3 }}>
      <TextField
        label="Search modules"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        size="small"
        fullWidth
      />
      <FormControlLabel
        control={<Switch checked={favoritesOnly} onChange={(event) => onFavoritesOnlyChange(event.target.checked)} />}
        label="Favorites only"
      />
    </Box>
  )
}

export default FilterBar
