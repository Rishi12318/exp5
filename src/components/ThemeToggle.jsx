import { Button } from '@mui/material'
import { useAppContext } from '../context/AppContext'

function ThemeToggle() {
  const { theme, toggleTheme } = useAppContext()

  return (
    <Button
      variant="outlined"
      onClick={toggleTheme}
      sx={{
        textTransform: 'none',
        borderRadius: '999px',
        borderColor: '#2f6f4f',
        color: '#2f6f4f',
      }}
    >
      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
    </Button>
  )
}

export default ThemeToggle
