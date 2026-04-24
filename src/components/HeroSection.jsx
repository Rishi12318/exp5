import { Container, Grid, Box, Typography, Button, Stack, Chip } from '@mui/material'

function HeroSection() {
  return (
    <Box className="hero-bg" sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Chip label="Now in early access" sx={{ mb: 2.5, backgroundColor: '#dceedd', color: '#22513a', fontWeight: 600 }} />
            <Typography variant="h2" className="hero-title" sx={{ mb: 2 }}>
              Grow Better Products With Thoughtful Insights
            </Typography>
            <Typography sx={{ color: '#4d5a4d', fontSize: { xs: '1rem', md: '1.1rem' }, maxWidth: 620, mb: 3 }}>
              BloomLab helps student teams and startups organize feedback, discover patterns, and build features users actually love.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button variant="contained" size="large" sx={{ textTransform: 'none', borderRadius: '999px', backgroundColor: '#2f6f4f', '&:hover': { backgroundColor: '#25583f' } }}>
                Request Demo
              </Button>
              <Button variant="outlined" size="large" sx={{ textTransform: 'none', borderRadius: '999px', borderColor: '#2f6f4f', color: '#2f6f4f' }}>
                View Dashboard
              </Button>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box className="glass-metric" sx={{ p: 3 }}>
              <Typography sx={{ color: '#2f6f4f', fontWeight: 700, mb: 1 }}>Weekly Signal</Typography>
              <Typography sx={{ fontSize: '2.4rem', fontWeight: 700, color: '#1f2d1f', mb: 0.5 }}>+38%</Typography>
              <Typography sx={{ color: '#526052', mb: 2 }}>Increase in actionable feedback quality</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label="Campus Clubs" size="small" />
                <Chip label="SaaS Teams" size="small" />
                <Chip label="Hackathon Projects" size="small" />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default HeroSection
