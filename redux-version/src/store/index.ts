import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import userReducer from './userSlice'
import uiReducer from './uiSlice'

export const store = configureStore({ reducer: { cart: cartReducer, user: userReducer, ui: uiReducer } })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
