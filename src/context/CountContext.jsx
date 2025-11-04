import { createContext, useContext, useState } from "react";


const CountContext = createContext()

export const CountContextProvider = ({children}) => {
  const [count, setCount] = useState(0) 

  return (
    <CountContext.Provider value={{count, setCount}}>
      {children}
    </CountContext.Provider>
  )
}

// eslint-disable-next-line
export const useCountContext = () => {
  const context = useContext(CountContext)
  if(context === undefined) throw new Error('useCountContext must be used inside of CountContextProvider')
  return context;
}