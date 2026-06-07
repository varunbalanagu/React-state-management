import React from 'react'
import { CartProvider } from './context/CartContext'
import { UserProvider } from './context/UserContext'
import { UIProvider } from './context/UIContext'
import { Header as SplitHeader } from './components/split/Header'
import { ProductListPage as SplitProductList } from './components/split/ProductListPage'
import { CartSidebar as SplitCartSidebar } from './components/split/CartSidebar'
import './App.css'

export default function AppOptimized(){
  return (
    <UserProvider>
      <UIProvider>
        <CartProvider>
          <div style={{ minHeight: '100vh' }}>
            <SplitHeader />
            <SplitProductList />
            <SplitCartSidebar />
          </div>
        </CartProvider>
      </UIProvider>
    </UserProvider>
  )
}
