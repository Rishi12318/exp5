import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  favorites: [],
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload)
      }
    },
    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter((itemId) => itemId !== action.payload)
    },
    clearFavorites: (state) => {
      state.favorites = []
    },
  },
})

export const { addFavorite, removeFavorite, clearFavorites } = appSlice.actions

export default appSlice.reducer
