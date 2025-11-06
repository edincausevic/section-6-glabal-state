import { createContext, useContext, useEffect, useState } from "react";


const ThemeContext = createContext()

export const ThemeContextProvider = ({children}) => {
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    if(!isDarkMode) {
      document.querySelector('html').classList = 'light'
    }else {
      document.querySelector('html').classList = ''
    }
  }, [isDarkMode])

  return (
    <ThemeContext.Provider value={{isDarkMode, setIsDarkMode}}>
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line
export const useThemeContext = () => {
  const context = useContext(ThemeContext)
  if(context === undefined) throw new Error('useThemeContext must be used insid of ThemeContextProvider')
  return context;
}