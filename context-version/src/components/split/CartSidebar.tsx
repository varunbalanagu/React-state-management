import React from 'react'
import { useCartContext } from '../../context/CartContext'
import { CartItem as CartItemComp } from './CartItem'
import { RenderCounter } from './Header'

export const CartSidebar: React.FC = ()=>{
  const { state } = useCartContext()
  const subtotal = state.items.reduce((sum,i)=>sum + i.price * i.quantity, 0)
  if(!state.isOpen) return null
  return (
    <div style={{position:'fixed',right:0,top:0,height:'100vh',width:300,background:'#fff',boxShadow:'-2px 0 5px rgba(0,0,0,0.2)',overflowY:'auto',zIndex:1000}}>
      <div style={{padding:16}}>
        <h2>Cart <RenderCounter componentName="CartSidebar" /></h2>
        {state.items.length===0 ? <p>Your cart is empty</p> : (
          <>
            {state.items.map(item=> <CartItemComp key={item.productId} item={item} />)}
            <div style={{padding:16,borderTop:'2px solid #eee'}}>
              <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
              <button style={{width:'100%',padding:12,background:'#28a745',color:'#fff',border:'none',borderRadius:4}}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
