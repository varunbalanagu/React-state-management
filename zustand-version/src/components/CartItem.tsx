import React from 'react'
import { useAppStore, CartItem as CartItemType } from '../store/useAppStore'
import { RenderCounter } from './Header'

export const CartItem: React.FC<{item:CartItemType}> = ({item})=>{
  const remove = useAppStore(s=>s.removeFromCart)
  const update = useAppStore(s=>s.updateCartQuantity)
  return (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:12,borderBottom:'1px solid #eee'}}>
      <div style={{flex:1}}>
        <h4>{item.name}</h4>
        <p>Price: ${item.price}</p>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>Qty:</label>
          <input type="number" min={1} value={item.quantity} onChange={(e)=> update(item.productId, parseInt(e.target.value)||1)} style={{width:50}}/>
        </div>
      </div>
      <button onClick={()=> remove(item.productId)} style={{padding:'0.5rem 1rem',background:'#dc3545',color:'#fff',border:'none',borderRadius:4}}>Remove</button>
      <RenderCounter componentName="CartItem" />
    </div>
  )
}
