import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const getInitialUser = () => {
  if (typeof window === 'undefined') return null
  const stored = sessionStorage.getItem('authUser')
  return stored ? JSON.parse(stored) : null
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialUser)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (user) {
      sessionStorage.setItem('authUser', JSON.stringify(user))
    } else {
      sessionStorage.removeItem('authUser')
    }
  }, [user])

  const login = useCallback((userData) => {
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const isLoggedIn = useMemo(() => !!user, [user])

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
