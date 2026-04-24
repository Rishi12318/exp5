import { Box, Container, Typography, Grid, Button, Chip } from '@mui/material'

const tiers = [
  {
    name: 'Starter',
    price: 'Free',
    details: 'Great for student projects and solo builders validating ideas.',
    perks: ['1 workspace', 'Up to 3 teammates', 'Basic reports'],
  },
  {
    name: 'Team',
    price: '$19/mo',
    details: 'For growing product teams that need faster insight loops.',
    perks: ['Unlimited workspaces', 'Advanced analytics', 'Priority support'],
    featured: true,
  },
  {
    name: 'Scale',
    price: '$49/mo',
    details: 'For organizations that run multiple products and squads.',
    perks: ['Custom permissions', 'Quarterly strategy review', 'Dedicated onboarding'],
  },
]

function Pricing() {
  return (
    <Box sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h3" className="hero-title" sx={{ textAlign: 'center', mb: 1.5 }}>
          Pricing Built For Momentum
        </Typography>
        <Typography sx={{ textAlign: 'center', color: '#546354', maxWidth: 680, mx: 'auto', mb: 5 }}>
          Continue your BloomLab journey with flexible plans that grow from classroom teams to full product organizations.
        </Typography>

        <div className="container px-0">
          <div className="row g-4">
            {tiers.map((tier) => (
              <div key={tier.name} className="col-12 col-md-4">
                <Box className={`price-card ${tier.featured ? 'price-card-featured' : ''}`} sx={{ p: 3.5, height: '100%' }}>
                  {tier.featured && <Chip label="Most Popular" size="small" sx={{ mb: 2, backgroundColor: '#dceedd', color: '#22513a', fontWeight: 700 }} />}
                  <Typography variant="h6" sx={{ color: '#1f2d1f' }}>{tier.name}</Typography>
                  <Typography sx={{ fontSize: '2rem', fontWeight: 700, color: '#1f2d1f', mt: 1, mb: 1 }}>{tier.price}</Typography>
                  <Typography sx={{ color: '#596859', mb: 2.2 }}>{tier.details}</Typography>

                  <ul className="price-list">
                    {tier.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>

                  <Button fullWidth variant={tier.featured ? 'contained' : 'outlined'} sx={{ mt: 2, textTransform: 'none', borderRadius: '999px', borderColor: '#2f6f4f', color: tier.featured ? '#fff' : '#2f6f4f', backgroundColor: tier.featured ? '#2f6f4f' : 'transparent', '&:hover': { backgroundColor: tier.featured ? '#25583f' : 'rgba(47, 111, 79, 0.08)' } }}>
                    Choose {tier.name}
                  </Button>
                </Box>
              </div>
            ))}
          </div>
        </div>

        <Grid container spacing={3} sx={{ mt: 5 }}>
          <Grid item xs={12} md={6}>
            <Box className="showcase-panel" sx={{ p: 3.5 }}>
              <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>Need Enterprise Billing?</Typography>
              <Typography sx={{ color: '#556455' }}>Contact us for annual invoicing, procurement support, and custom compliance requirements.</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className="showcase-panel" sx={{ p: 3.5 }}>
              <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>Educational Discounts</Typography>
              <Typography sx={{ color: '#556455' }}>Academic teams get additional discounting for clubs, hackathons, and student labs.</Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Pricing
