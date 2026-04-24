import { Box, Container, Grid, Typography } from '@mui/material'
import CardComponent from '../components/CardComponent'
import HeroSection from '../components/HeroSection'
import { useAppContext } from '../context/AppContext'

const featureCards = [
  {
    id: 'feedback',
    icon: '📊',
    title: 'Unified Signals',
    description: 'Collect insights from forms, chats, and surveys in one clear workspace.',
  },
  {
    id: 'segments',
    icon: '🧠',
    title: 'Pattern Detection',
    description: 'Surface repeated pain points and opportunities without manual spreadsheet work.',
  },
  {
    id: 'roadmap',
    icon: '🚀',
    title: 'Action Planning',
    description: 'Turn insights into roadmap-ready tasks with confidence and measurable impact.',
  },
]

function Home() {
  const { user } = useAppContext()

  return (
    <>
      <HeroSection />

      <Box sx={{ pb: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ color: '#1f2d1f', mb: 1.5, textAlign: 'center' }}>
            Built For Real Product Work
          </Typography>
          <Typography sx={{ color: '#556455', mb: 4, textAlign: 'center', maxWidth: 650, mx: 'auto' }}>
            A modern interface for students and teams who need beautiful tools and practical outcomes.
          </Typography>
          <Typography sx={{ color: '#2f6f4f', textAlign: 'center', fontWeight: 600, mb: 3 }}>
            Logged in as {user.name} - {user.role}
          </Typography>

          <div className="container px-0">
            <div className="row g-4">
              {featureCards.map((card) => (
                <div key={card.title} className="col-12 col-md-4">
                  <CardComponent {...card} />
                </div>
              ))}
            </div>
          </div>

          <Grid container spacing={3} sx={{ mt: 5 }}>
            <Grid item xs={12} md={6}>
              <Box className="showcase-panel" sx={{ p: 3.5 }}>
                <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>Dashboard Overview</Typography>
                <Typography sx={{ color: '#556455' }}>Track idea validation, customer sentiment, and sprint outcomes in one fluid timeline.</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box className="showcase-panel" sx={{ p: 3.5 }}>
                <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>Presentation Ready</Typography>
                <Typography sx={{ color: '#556455' }}>Share progress snapshots with mentors, classmates, and stakeholders in minutes.</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  )
}

export default Home
