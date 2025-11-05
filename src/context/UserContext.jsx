import { createContext, useContext, useState } from "react";


const UserContext = createContext()

export const UserContextProvider = ({children}) => {
  const [user, setUser] = useState(null)

  const login = (data) => {

    setUser(data)
    localStorage.setItem('token', data.token)
  }

  const logout = () => {
    
    localStorage.removeItem('token')
    window.location.href = '/auth/login'
  }

  const value = { user, login, logout }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

// eslint-disable-next-line
export const useUserContext = () => {
  const context = useContext(UserContext)
  if(context === undefined) throw new Error('useUserContext must be used inside of UserContextProvider')
  return context
}
