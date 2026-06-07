import React, { useRef } from 'react'
import { useAppStore } from '../store/useAppStore'

export const RenderCounter: React.FC<{componentName:string}> = ()=>{
  const r = useRef(0)
  r.current++
  return <small data-testid="render-count" style={{marginLeft:8,fontSize:12,color:'#888'}}>{r.current}</small>
}

export const Header: React.FC = ()=>{
  const theme = useAppStore(s=>s.ui.theme)
  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:16,backgroundColor: theme==='dark' ? '#333' : '#f5f5f5'}}>
      <div>
        <h1>🛒 Shopping Cart</h1>
        <RenderCounter componentName="Header" />
      </div>
      <div style={{display:'flex',gap:16}}>
        <UserInfo />
        <CartItemCount />
        <ThemeSwitcher />
      </div>
    </header>
  )
}

export const UserInfo: React.FC = ()=>{
  const user = useAppStore(s=>s.user)
  return <div>{user.isLoggedIn ? <p>👤 {user.name}</p> : <p>Not logged in</p>}</div>
}

export const CartItemCount: React.FC = ()=>{
  const total = useAppStore(s=> s.cart.items.reduce((sum,i)=>sum+i.quantity,0))
  const toggle = useAppStore(s=>s.toggleCart)
  return <button onClick={toggle} style={{padding:'0.5rem 1rem',background:'#007bff',color:'#fff',border:'none',borderRadius:4}}>
    🛒 {total} <RenderCounter componentName="CartItemCount" />
  </button>
}

export const ThemeSwitcher: React.FC = ()=>{
  const theme = useAppStore(s=>s.ui.theme)
  const setTheme = useAppStore(s=>s.setTheme)
  return <button onClick={()=> setTheme(theme==='light'?'dark':'light')} style={{padding:'0.5rem 1rem',background:'#6c757d',color:'#fff',border:'none',borderRadius:4}}>{theme==='light' ? '🌙' : '☀️'}</button>
}
