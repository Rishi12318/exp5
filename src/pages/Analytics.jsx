import { useMemo, useState } from 'react'
import { Box, Button, Chip, Container, Grid, Typography } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import FilterBar from '../components/FilterBar'
import { addFavorite, removeFavorite, clearFavorites } from '../redux/slices/appSlice'

const modules = [
  { id: 'feedback', name: 'Feedback Stream', category: 'Insights', impact: 9 },
  { id: 'segments', name: 'Audience Segments', category: 'Research', impact: 7 },
  { id: 'trends', name: 'Trend Radar', category: 'Analytics', impact: 8 },
  { id: 'roadmap', name: 'Roadmap Planner', category: 'Planning', impact: 10 },
  { id: 'pulse', name: 'Sentiment Pulse', category: 'Monitoring', impact: 6 },
]

function Analytics() {
  const dispatch = useDispatch()
  const favorites = useSelector((state) => state.app.favorites)
  const [query, setQuery] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const filteredModules = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return modules.filter((moduleItem) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        moduleItem.name.toLowerCase().includes(normalizedQuery) ||
        moduleItem.category.toLowerCase().includes(normalizedQuery)

      const matchesFavorites = !favoritesOnly || favorites.includes(moduleItem.id)

      return matchesQuery && matchesFavorites
    })
  }, [query, favoritesOnly, favorites])

  const analyticsSummary = useMemo(() => {
    const selectedModules = modules.filter((moduleItem) => favorites.includes(moduleItem.id))
    const impactTotal = selectedModules.reduce((sum, moduleItem) => sum + moduleItem.impact, 0)

    return {
      selectedCount: selectedModules.length,
      avgImpact: selectedModules.length === 0 ? 0 : (impactTotal / selectedModules.length).toFixed(1),
      filteredCount: filteredModules.length,
    }
  }, [favorites, filteredModules])

  return (
    <Box sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h3" className="hero-title" sx={{ mb: 1.5, textAlign: 'center' }}>
          Analytics Workspace
        </Typography>
        <Typography sx={{ textAlign: 'center', color: '#556455', maxWidth: 760, mx: 'auto', mb: 4 }}>
          Use filters to explore modules and build your favorites list. This page demonstrates Redux Toolkit + useMemo optimization.
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Selected: {analyticsSummary.selectedCount}</Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Avg Impact: {analyticsSummary.avgImpact}</Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Filtered Results: {analyticsSummary.filteredCount}</Box>
          </Grid>
        </Grid>

        <FilterBar
          query={query}
          onQueryChange={setQuery}
          favoritesOnly={favoritesOnly}
          onFavoritesOnlyChange={setFavoritesOnly}
        />

        <div className="container px-0">
          <div className="row g-4">
            {filteredModules.map((moduleItem) => {
              const isFavorite = favorites.includes(moduleItem.id)

              return (
                <div key={moduleItem.id} className="col-12 col-md-6 col-lg-4">
                  <Box className="analytics-card" sx={{ p: 3, height: '100%' }}>
                    <Chip label={moduleItem.category} size="small" sx={{ mb: 1.5 }} />
                    <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 0.5 }}>
                      {moduleItem.name}
                    </Typography>
                    <Typography sx={{ color: '#586758', mb: 2 }}>Impact score: {moduleItem.impact}/10</Typography>

                    <Button
                      fullWidth
                      variant={isFavorite ? 'outlined' : 'contained'}
                      onClick={() => (isFavorite ? dispatch(removeFavorite(moduleItem.id)) : dispatch(addFavorite(moduleItem.id)))}
                      sx={{
                        textTransform: 'none',
                        borderRadius: '999px',
                        borderColor: '#2f6f4f',
                        color: isFavorite ? '#2f6f4f' : '#fff',
                        backgroundColor: isFavorite ? 'transparent' : '#2f6f4f',
                        '&:hover': {
                          backgroundColor: isFavorite ? 'rgba(47, 111, 79, 0.08)' : '#25583f',
                        },
                      }}
                    >
                      {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
                    </Button>
                  </Box>
                </div>
              )
            })}
          </div>
        </div>

        <Button
          onClick={() => dispatch(clearFavorites())}
          variant="text"
          sx={{ mt: 3, textTransform: 'none', color: '#2f6f4f', fontWeight: 600 }}
        >
          Clear All Favorites
        </Button>
      </Container>
    </Box>
  )
}

export default Analytics
