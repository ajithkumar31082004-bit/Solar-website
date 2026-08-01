import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, AuthState, LoginCredentials } from '@/types'
import api from '@/services/api'

interface AuthContextType extends AuthState {
  login: (creds: LoginCredentials) => Promise<void>
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: localStorage.getItem('solartech-token'),
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    const token = localStorage.getItem('solartech-token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      api.get('/auth/me')
        .then(res => {
          setState({ user: res.data.data, token, isAuthenticated: true, isLoading: false })
        })
        .catch(() => {
          localStorage.removeItem('solartech-token')
          setState(s => ({ ...s, token: null, isAuthenticated: false, isLoading: false }))
        })
    } else {
      setState(s => ({ ...s, isLoading: false }))
    }
  }, [])

  const login = async (creds: LoginCredentials) => {
    const res = await api.post('/auth/login', creds)
    const { token, user } = res.data.data
    localStorage.setItem('solartech-token', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setState({ user, token, isAuthenticated: true, isLoading: false })
  }

  const logout = () => {
    localStorage.removeItem('solartech-token')
    delete api.defaults.headers.common['Authorization']
    setState({ user: null, token: null, isAuthenticated: false, isLoading: false })
  }

  const updateUser = (userData: Partial<User>) => {
    setState(s => s.user ? { ...s, user: { ...s.user, ...userData } } : s)
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
