import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { CartItem, CartState, Product } from '@/types'

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { id: string; qty: number } }
  | { type: 'CLEAR_CART' }

interface CartContextType extends CartState {
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(i => i.product.id === action.payload.id)
      const items = exists
        ? state.items.map(i => i.product.id === action.payload.id
            ? { ...i, quantity: i.quantity + 1 }
            : i)
        : [...state.items, { product: action.payload, quantity: 1 }]
      const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
      return { items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) }
    }
    case 'REMOVE_ITEM': {
      const items = state.items.filter(i => i.product.id !== action.payload)
      const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
      return { items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) }
    }
    case 'UPDATE_QTY': {
      const items = state.items.map(i =>
        i.product.id === action.payload.id ? { ...i, quantity: Math.max(1, action.payload.qty) } : i
      )
      const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
      return { items, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) }
    }
    case 'CLEAR_CART':
      return { items: [], total: 0, itemCount: 0 }
    default:
      return state
  }
}

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0, itemCount: 0 })

  return (
    <CartContext.Provider value={{
      ...state,
      addItem: (p) => dispatch({ type: 'ADD_ITEM', payload: p }),
      removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
