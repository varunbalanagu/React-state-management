import React from 'react'
import { Provider } from 'react-redux'
import { store } from './store'
import { Header } from './components/Header'
import { ProductListPage } from './components/ProductListPage'
import { CartSidebar } from './components/CartSidebar'

export default function App(){
  return (
    <Provider store={store}>
      <div style={{ minHeight: '100vh' }}>
        <Header />
        <ProductListPage />
        <CartSidebar />
      </div>
    </Provider>
  )
}
