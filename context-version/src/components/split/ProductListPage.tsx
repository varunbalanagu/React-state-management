import React from 'react'
import { PRODUCTS } from '../../data/products'
import { ProductCard } from './ProductCard'
import { RenderCounter } from './Header'

export const ProductListPage: React.FC = ()=>{
  return (
    <div style={{padding:32}}>
      <h2>Products <RenderCounter componentName="ProductListPage" /></h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16}}>
        {PRODUCTS.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
