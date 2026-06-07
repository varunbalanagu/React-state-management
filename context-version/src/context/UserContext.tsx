import React, { createContext, useReducer, ReactNode } from 'react'

type UserState = { name: string; isLoggedIn: boolean }
type UserAction = { type: 'SET_USER'; payload: UserState }

const initialState: UserState = { name: 'John Doe', isLoggedIn: true }

const userReducer = (state: UserState, action: UserAction): UserState => {
  switch (action.type) {
    case 'SET_USER':
      return action.payload
    default:
      return state
  }
}

export const UserContext = createContext<{ state: UserState; dispatch: React.Dispatch<UserAction> } | null>(null)

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState)
  return <UserContext.Provider value={{ state, dispatch }}>{children}</UserContext.Provider>
}

export const useUserContext = () => {
  const ctx = React.useContext(UserContext)
  if (!ctx) throw new Error('useUserContext must be used within UserProvider')
  return ctx
}
