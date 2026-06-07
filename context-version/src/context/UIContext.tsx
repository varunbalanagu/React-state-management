import React, { createContext, useReducer, ReactNode } from 'react'

type UIState = { theme: 'light' | 'dark'; notification: { message: string; type: string } | null }
type UIAction = { type: 'SET_THEME'; payload: 'light' | 'dark' } | { type: 'SET_NOTIFICATION'; payload: { message: string; type: string } | null }

const initialState: UIState = { theme: 'light', notification: null }

const uiReducer = (state: UIState, action: UIAction): UIState => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload }
    default:
      return state
  }
}

export const UIContext = createContext<{ state: UIState; dispatch: React.Dispatch<UIAction> } | null>(null)

export const UIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(uiReducer, initialState)
  return <UIContext.Provider value={{ state, dispatch }}>{children}</UIContext.Provider>
}

export const useUIContext = () => {
  const ctx = React.useContext(UIContext)
  if (!ctx) throw new Error('useUIContext must be used within UIProvider')
  return ctx
}
