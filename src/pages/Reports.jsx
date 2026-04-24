import { useMemo } from 'react'
import { Box, Container, Grid, Typography, Button } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { clearFavorites, removeFavorite } from '../redux/slices/appSlice'
import { useAppContext } from '../context/AppContext'

const modules = [
  { id: 'feedback', name: 'Feedback Stream', area: 'Insights', impact: 9 },
  { id: 'segments', name: 'Audience Segments', area: 'Research', impact: 7 },
  { id: 'trends', name: 'Trend Radar', area: 'Analytics', impact: 8 },
  { id: 'roadmap', name: 'Roadmap Planner', area: 'Planning', impact: 10 },
  { id: 'pulse', name: 'Sentiment Pulse', area: 'Monitoring', impact: 6 },
]

function Reports() {
  const dispatch = useDispatch()
  const favorites = useSelector((state) => state.app.favorites)
  const { user, theme } = useAppContext()

  const selectedModules = useMemo(
    () => modules.filter((moduleItem) => favorites.includes(moduleItem.id)),
    [favorites]
  )

  const summary = useMemo(() => {
    const totalImpact = selectedModules.reduce((sum, moduleItem) => sum + moduleItem.impact, 0)
    const groupedByArea = selectedModules.reduce((acc, moduleItem) => {
      acc[moduleItem.area] = (acc[moduleItem.area] || 0) + 1
      return acc
    }, {})

    return {
      count: selectedModules.length,
      averageImpact: selectedModules.length === 0 ? 0 : (totalImpact / selectedModules.length).toFixed(1),
      areaBreakdown: groupedByArea,
    }
  }, [selectedModules])

  return (
    <Box sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h3" className="hero-title" sx={{ mb: 1.5, textAlign: 'center' }}>
          Reports Center
        </Typography>
        <Typography sx={{ textAlign: 'center', color: '#556455', maxWidth: 760, mx: 'auto', mb: 2 }}>
          Personalized report for {user.name} in {theme} mode. This page combines Context state, Redux selectors/dispatch, and memoized summaries.
        </Typography>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Favorites Selected: {summary.count}</Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Average Impact: {summary.averageImpact}</Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box className="metric-tile">Areas Tracked: {Object.keys(summary.areaBreakdown).length}</Box>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {Object.entries(summary.areaBreakdown).map(([area, count]) => (
            <Grid item xs={12} md={4} key={area}>
              <Box className="report-chip-card" sx={{ p: 2.5 }}>
                <Typography sx={{ color: '#1f2d1f', fontWeight: 700 }}>{area}</Typography>
                <Typography sx={{ color: '#556455' }}>{count} module(s) selected</Typography>
              </Box>
            </Grid>
          ))}
          {Object.keys(summary.areaBreakdown).length === 0 && (
            <Grid item xs={12}>
              <Box className="report-chip-card" sx={{ p: 2.5 }}>
                <Typography sx={{ color: '#556455' }}>No favorites selected yet. Visit Home or Analytics to add favorites.</Typography>
              </Box>
            </Grid>
          )}
        </Grid>

        <div className="container px-0">
          <div className="row g-3">
            {selectedModules.map((moduleItem) => (
              <div key={moduleItem.id} className="col-12 col-md-6">
                <Box className="analytics-card" sx={{ p: 2.8 }}>
                  <Typography sx={{ fontWeight: 700, color: '#1f2d1f' }}>{moduleItem.name}</Typography>
                  <Typography sx={{ color: '#556455', mb: 1.2 }}>{moduleItem.area} · impact {moduleItem.impact}/10</Typography>
                  <Button
                    onClick={() => dispatch(removeFavorite(moduleItem.id))}
                    size="small"
                    sx={{ textTransform: 'none', color: '#2f6f4f', fontWeight: 700 }}
                  >
                    Remove
                  </Button>
                </Box>
              </div>
            ))}
          </div>
        </div>

        <Button
          onClick={() => dispatch(clearFavorites())}
          variant="text"
          sx={{ mt: 3, textTransform: 'none', color: '#2f6f4f', fontWeight: 700 }}
        >
          Reset Report Selection
        </Button>
      </Container>
    </Box>
  )
}

export default Reports
