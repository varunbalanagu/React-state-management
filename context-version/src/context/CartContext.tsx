import React, { createContext, useReducer, ReactNode } from 'react'
import { CartItem } from './AppContext'

type CartState = { items: CartItem[]; isOpen: boolean }
type CartAction =
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'TOGGLE_CART' }

const initialState: CartState = { items: [], isOpen: false }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.items.find(i => i.productId === action.payload.productId)
      if (existing) {
        return { ...state, items: state.items.map(i => i.productId === action.payload.productId ? { ...i, quantity: i.quantity + action.payload.quantity } : i) }
      }
      return { ...state, items: [...state.items, action.payload] }
    }
    case 'REMOVE_FROM_CART':
      return { ...state, items: state.items.filter(i => i.productId !== action.payload) }
    case 'UPDATE_CART_QUANTITY':
      return { ...state, items: state.items.map(i => i.productId === action.payload.productId ? { ...i, quantity: action.payload.quantity } : i) }
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen }
    default:
      return state
  }
}

export const CartContext = createContext<{
  state: CartState; dispatch: React.Dispatch<CartAction>
} | null>(null)

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export const useCartContext = () => {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be used within CartProvider')
  return ctx
}
