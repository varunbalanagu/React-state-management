import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type UserState = { name: string; isLoggedIn: boolean }

const initialState: UserState = { name: 'John Doe', isLoggedIn: true }

const userSlice = createSlice({ name: 'user', initialState, reducers: {
  setUser(state, action: PayloadAction<UserState>){ state.name = action.payload.name; state.isLoggedIn = action.payload.isLoggedIn }
}})

export const { setUser } = userSlice.actions
export default userSlice.reducer
