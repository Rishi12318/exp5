import { Container, Stack, Typography } from '@mui/material'

function Footer() {
  return (
    <footer className="site-footer">
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1.5} py={4}>
          <Typography sx={{ color: '#2c3f2d', fontWeight: 700 }}>BloomLab</Typography>
          <Typography sx={{ color: '#5a695a' }}>© 2026 BloomLab. Crafted with Bootstrap + MUI.</Typography>
        </Stack>
      </Container>
    </footer>
  )
}

export default Footer
