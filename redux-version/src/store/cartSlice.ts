import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type CartItem = { productId: string; name: string; quantity: number; price: number }

type CartState = { items: CartItem[]; isOpen: boolean }

const initialState: CartState = { items: [], isOpen: false }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(i=>i.productId===action.payload.productId)
      if(existing){ existing.quantity += action.payload.quantity }
      else state.items.push(action.payload)
    },
    removeFromCart(state, action: PayloadAction<string>){
      state.items = state.items.filter(i=>i.productId!==action.payload)
    },
    updateCartQuantity(state, action: PayloadAction<{productId:string; quantity:number}>) {
      const it = state.items.find(i=>i.productId===action.payload.productId)
      if(it) it.quantity = action.payload.quantity
    },
    toggleCart(state){ state.isOpen = !state.isOpen }
  }
})

export const { addToCart, removeFromCart, updateCartQuantity, toggleCart } = cartSlice.actions
export default cartSlice.reducer
