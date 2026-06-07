import React from 'react'
import { CartItem as CartItemType } from '../../context/AppContext'
import { useCartContext } from '../../context/CartContext'
import { RenderCounter } from './Header'

export const CartItem: React.FC<{item:CartItemType}> = ({item})=>{
  const { dispatch } = useCartContext()
  return (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:12,borderBottom:'1px solid #eee'}}>
      <div style={{flex:1}}>
        <h4>{item.name}</h4>
        <p>Price: ${item.price}</p>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>Qty:</label>
          <input type="number" min={1} value={item.quantity} onChange={(e)=> dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { productId: item.productId, quantity: parseInt(e.target.value)||1 } })} style={{width:50}}/>
        </div>
      </div>
      <button onClick={()=> dispatch({ type: 'REMOVE_FROM_CART', payload: item.productId })} style={{padding:'0.5rem 1rem',background:'#dc3545',color:'#fff',border:'none',borderRadius:4}}>Remove</button>
      <RenderCounter componentName="CartItem" />
    </div>
  )
}
