import { Card, CardContent, Typography, Box } from '@mui/material'
import { Button } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { addFavorite, removeFavorite } from '../redux/slices/appSlice'

function CardComponent({ id, icon, title, description }) {
  const dispatch = useDispatch()
  const favorites = useSelector((state) => state.app.favorites)
  const isFavorite = id ? favorites.includes(id) : false

  const handleFavoriteClick = () => {
    if (!id) {
      return
    }
    if (isFavorite) {
      dispatch(removeFavorite(id))
    } else {
      dispatch(addFavorite(id))
    }
  }

  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 4, border: '1px solid #d7ddd3', backgroundColor: '#ffffffc7' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ width: 46, height: 46, borderRadius: 2.5, backgroundColor: '#dceedd', color: '#22513a', display: 'grid', placeItems: 'center', fontSize: '1.25rem', mb: 2 }}>
          {icon}
        </Box>
        <Typography variant="h6" sx={{ color: '#1f2d1f', mb: 1 }}>
          {title}
        </Typography>
        <Typography sx={{ color: '#556455' }}>{description}</Typography>
        {id && (
          <Button
            onClick={handleFavoriteClick}
            size="small"
            sx={{ mt: 1.4, textTransform: 'none', color: '#2f6f4f', fontWeight: 700 }}
          >
            {isFavorite ? 'Unfavorite' : 'Add Favorite'}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default CardComponent
