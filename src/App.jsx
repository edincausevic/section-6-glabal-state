import { RouterProvider } from "react-router-dom";
import { routes } from "./routing/routes";
import { UserContextProvider } from "./context/UserContext";


function App() {
  
  return (
    <UserContextProvider>
      <RouterProvider router={routes}></RouterProvider>
    </UserContextProvider>
  );
}

export default App














