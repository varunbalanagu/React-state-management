import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type Notification = { message: string; type: string }
type UIState = { theme: 'light' | 'dark'; notification: Notification | null }

const initialState: UIState = { theme: 'light', notification: null }

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<'light' | 'dark'>) {
      state.theme = action.payload
    },
    setNotification(state, action: PayloadAction<Notification | null>) {
      state.notification = action.payload
    },
  },
})

export const { setTheme, setNotification } = uiSlice.actions
export default uiSlice.reducer
