import React, { useState } from 'react'
import { Product } from '../../data/products'
import { useCartContext } from '../../context/CartContext'
import { RenderCounter } from './Header'

export const ProductCard: React.FC<{product:Product}> = ({product})=>{
  const { dispatch } = useCartContext()
  const [added,setAdded] = useState(false)
  const handle = ()=>{
    dispatch({ type: 'ADD_TO_CART', payload: { productId: product.id, name: product.name, quantity: 1, price: product.price } })
    setAdded(true)
    setTimeout(()=>setAdded(false),1500)
  }
  return (
    <div style={{border:'1px solid #ddd',borderRadius:8,padding:16,textAlign:'center',background:'#fff'}}>
      <div style={{fontSize:48}}>{product.image}</div>
      <h3>{product.name}</h3>
      <p style={{fontSize:18,color:'#007bff'}}>${product.price}</p>
      <button onClick={handle} style={{padding:'0.5rem 1rem',background: added ? '#28a745' : '#007bff',color:'#fff',border:'none',borderRadius:4}}>{added? '✓ Added' : 'Add to Cart'}</button>
      <RenderCounter componentName="ProductCard" />
    </div>
  )
}
