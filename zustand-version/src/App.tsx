import React from 'react'
import { Header } from './components/Header'
import { ProductListPage } from './components/ProductListPage'
import { CartSidebar } from './components/CartSidebar'

export default function App(){
  return (
    <div style={{ minHeight: '100vh' }}>
      <Header />
      <ProductListPage />
      <CartSidebar />
    </div>
  )
}
