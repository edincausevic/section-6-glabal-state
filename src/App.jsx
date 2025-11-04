import { Activity, useState } from "react";
import { CountContextProvider, useCountContext } from "./context/CountContext";


const Display = () => {

  return <Count/>
}

const Count = () => {
  const {count} = useCountContext()

  return <h2>{count}</h2>
}

function App() {
  const [isVisible, setisVisible] = useState(true)
  // const [count, setCount] = useState(0) 
  const {setCount} = useCountContext()
  
  return (
    <CountContextProvider>
      {/* {isVisible && <h1>{count}</h1>} */}
      <Activity mode={isVisible ? "visible" : "hidden"}>
        <Display/>
      </Activity>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
      <button onClick={() => setisVisible(!isVisible)}>Toggle</button>
    </CountContextProvider>
  );
}

export default App














