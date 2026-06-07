import create from 'zustand'

export type CartItem = { productId: string; name: string; quantity: number; price: number }

type State = {
  cart: { items: CartItem[]; isOpen: boolean }
  user: { name: string; isLoggedIn: boolean }
  ui: { theme: 'light'|'dark'; notification: { message:string; type:string } | null }
  addToCart: (item: CartItem) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId:string, quantity:number) => void
  toggleCart: () => void
  setTheme: (theme: 'light'|'dark') => void
}

export const useAppStore = create<State>((set,get) => ({
  cart: { items: [], isOpen: false },
  user: { name: 'John Doe', isLoggedIn: true },
  ui: { theme: 'light', notification: null },
  addToCart: (item) => set(state => {
    const existing = state.cart.items.find(i=>i.productId===item.productId)
    if(existing){
      return { cart: { ...state.cart, items: state.cart.items.map(i=> i.productId===item.productId ? { ...i, quantity: i.quantity + item.quantity } : i) } }
    }
    return { cart: { ...state.cart, items: [...state.cart.items, item] } }
  }),
  removeFromCart: (productId)=> set(state => ({ cart: { ...state.cart, items: state.cart.items.filter(i=>i.productId!==productId) } })),
  updateCartQuantity: (productId, quantity) => set(state => ({ cart: { ...state.cart, items: state.cart.items.map(i=> i.productId===productId? { ...i, quantity } : i) } })),
  toggleCart: () => set(state => ({ cart: { ...state.cart, isOpen: !state.cart.isOpen, items: state.cart.items } })),
  setTheme: (theme) => set(state => ({ ui: { ...state.ui, theme } })),
}))
