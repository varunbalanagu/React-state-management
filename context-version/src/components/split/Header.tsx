import React from 'react'
import { useUserContext } from '../../context/UserContext'
import { useCartContext } from '../../context/CartContext'
import { useUIContext } from '../../context/UIContext'

export const RenderCounter: React.FC<{componentName:string}> = ()=>{
  const r = React.useRef(0)
  r.current++
  return <small data-testid="render-count" style={{marginLeft:8,fontSize:12,color:'#888'}}>{r.current}</small>
}

export const Header: React.FC = ()=>{
  const { state: uiState, dispatch: uiDispatch } = useUIContext()
  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:16,backgroundColor: uiState.theme==='dark' ? '#333' : '#f5f5f5'}}>
      <div>
        <h1>🛒 Shopping Cart</h1>
        <RenderCounter componentName="Header" />
      </div>
      <div style={{display:'flex',gap:16}}>
        <UserInfo />
        <CartItemCount />
        <ThemeSwitcher uiState={uiState} uiDispatch={uiDispatch} />
      </div>
    </header>
  )
}

export const UserInfo: React.FC = ()=>{
  const { state } = useUserContext()
  return <div>{state.isLoggedIn ? <p>👤 {state.name}</p> : <p>Not logged in</p>}</div>
}

export const CartItemCount: React.FC = ()=>{
  const { state, dispatch } = useCartContext()
  const total = state.items.reduce((s,i)=>s+i.quantity,0)
  return <button onClick={() => dispatch({ type: 'TOGGLE_CART' })} style={{padding:'0.5rem 1rem',background:'#007bff',color:'#fff',border:'none',borderRadius:4}}>🛒 {total} <RenderCounter componentName="CartItemCount" /></button>
}

const ThemeSwitcher: React.FC<{uiState:any; uiDispatch:any}> = ({uiState, uiDispatch}) => {
  return <button onClick={() => uiDispatch({ type: 'SET_THEME', payload: uiState.theme==='light' ? 'dark' : 'light' })} style={{padding:'0.5rem 1rem',background:'#6c757d',color:'#fff',border:'none',borderRadius:4}}>{uiState.theme==='light' ? '🌙' : '☀️'}</button>
}
