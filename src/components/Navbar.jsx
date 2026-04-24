import { AppBar, Toolbar, Typography, Button, Stack, Container } from '@mui/material'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useAppContext } from '../context/AppContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Analytics', to: '/analytics' },
  { label: 'Reports', to: '/reports' },
]

function Navbar() {
  const { user } = useAppContext()

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: 'rgba(247, 248, 245, 0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #d9ded6' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72, justifyContent: 'space-between' }}>
          <Stack direction="row" alignItems="center" spacing={1.2}>
            <Typography variant="h6" sx={{ color: '#1f2d1f', fontWeight: 700, letterSpacing: '0.02em' }}>
              BloomLab
            </Typography>
            <Typography sx={{ color: '#5a695a', fontSize: '0.9rem' }}>
              {user.name}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="center">
            {navLinks.map((link) => (
              <Button
                key={link.label}
                component={NavLink}
                to={link.to}
                sx={{
                  color: '#304030',
                  textTransform: 'none',
                  fontWeight: 600,
                  '&.active': {
                    color: '#1f2d1f',
                    backgroundColor: 'rgba(47, 111, 79, 0.10)',
                  },
                }}
              >
                {link.label}
              </Button>
            ))}
            <ThemeToggle />
            <Button variant="contained" sx={{ textTransform: 'none', borderRadius: '999px', backgroundColor: '#2f6f4f', '&:hover': { backgroundColor: '#25583f' } }}>
              Start Free
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar
