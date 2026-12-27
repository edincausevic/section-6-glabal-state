import { createContext, useContext, useState } from "react";


const QuizDataContext = createContext()

const initialState = {
  dashboard: null
}

export const QuizDataContextProvider = ({children}) => {
  const [quizData, setQuizData] = useState(initialState);

  const setDashboardData = (dashboardData) => {
    setQuizData(prev => ({
      ...prev,
      dashboard: dashboardData
    }))
  } 

  const resetDataToInitialData = () => setQuizData(initialState)

  const value = {
    quizData,
    setDashboardData,
    resetDataToInitialData
  }

  return (
<QuizDataContext.Provider value={value}>
 {children}
</QuizDataContext.Provider>
)
}

// eslint-disable-next-line
export const useQuizDataContext = () => {
  const context = useContext(QuizDataContext)
  if(context === undefined) throw new Error('useQuizDataContext must be used inside of QuizDataContextProvider')
  return context;
}