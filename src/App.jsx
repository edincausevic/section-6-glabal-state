import { RouterProvider } from "react-router-dom";
import { routes } from "./routing/routes";
import { UserContextProvider } from "./context/UserContext";
import { QuizDataContextProvider } from "./context/QuizDataContext";


function App() {
  
  return (
    <UserContextProvider>
      <QuizDataContextProvider>
        <RouterProvider router={routes}></RouterProvider>
      </QuizDataContextProvider>
    </UserContextProvider>
  );
}

export default App














