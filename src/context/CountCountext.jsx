import { createContext, useContext, useState } from "react";


const CountCountext = createContext()

export const CountCountextProvider = ({children}) => {
  const [count, setCount] = useState(0)

  return (
    <CountCountext.Provider value={{count, setCount}}>
      {children}
    </CountCountext.Provider>
  )
}

// eslint-disable-next-line
export const useCountCountext = () => {
  const contenxt = useContext(CountCountext)
  if(contenxt === undefined) throw new Error('useCountCountext must be used inside of CountCountextProvider')
  return contenxt;
}