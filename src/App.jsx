import { useCallback, useEffect, useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0) 
  const user = useMemo(() => ({name: "Muhammad Ali", age: 23}), [])
  
  const logCount = useCallback((count) => {
    console.log(`${user.name} clicked ${count} times.`)
  }, [user])

  useEffect(() => {
    logCount(count)
  }, [count, logCount])

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App























// 1 ////////////////////
// Turn on ES Lint

// function App() {
//   const [count, setCount] = useState(0)

//   useEffect(() => {
//     console.log(`You clicked ${count} times.`)
//   }, [count])

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }


// 2 ////////////////////

// function App() {
//   const [count, setCount] = useState(0)

  
//   const logCount = useCallback((count) => {
//     console.log(`You clicked ${count} times.`)
//   }, []) // show with count dependency first, then add argument

//   useEffect(() => {
//     logCount(count)
//   }, [count, logCount])

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }


// 3 ////////////////////


// function App() {
//   const [count, setCount] = useState(0)
//   const user = useMemo(() => ({name: 'Edin', age: 23}), [])
  
//   const logCount = useCallback((count) => {
//     console.log(`${user.name} clicked ${count} times.`)
//   }, [user]) // show first with user.name 

//   useEffect(() => {
//     logCount(count)
//   }, [count, logCount])

//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </>
//   );
// }


// 4 ////////////////////



// function App() {
//   const [count, setCount] = React.useState(0);
//   const user = useMemo(() => ({name: 'John', age: 23}), [])

//   const increment = useCallback(() => {
//     setCount(prev => prev + 1)
//   }, [])

//   const handleClick = useCallback(() => {
//     console.log('Count: ' + count + ' ' + user.name)
//   }, [count, user]);

//   useEffect(() => {
//     handleClick()
//   }, [count, handleClick]) 

//   useEffect(() => {
//     console.log('--------------------')
//   })


//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={increment}>Increment</button>

//       <Child onClick={increment}/>
//     </>
//   );
// }




// 5 ////////////////////


// const Child = ({ onClick }) => {
//   console.log('Child is rendered');
//   return <button onClick={onClick}>Click to Increment Parent Count</button>;
// }


// function App() {
//   const [count, setCount] = useState(0)
//   const user = useMemo(() => ({name: 'Edin', age: 23}), [])

//   const incrementWithChild = useCallback(() => {
//     setCount(prevCount => prevCount + 1)
//   }, [])
  
//   const logCount = useCallback((count) => {
//     console.log(`${user.name} clicked ${count} times.`)
//   }, [user]) // show first with user.name 

//   useEffect(() => {
//     logCount(count)
//   }, [count, logCount])

//   console.log('----------------------------')
//   return (
//     <>
//       <h2>{count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>

//       <Child onClick={incrementWithChild}/>
//     </>
//   );
// }


// 6 ////////////////////

// function App() {
  //   const [isVisible, setisVisible] = useState(true)
  //   const [count, setCount] = useState(0)
  
  //   return (
  //     <>
  //       <Activity mode={isVisible ? "visible" : "hidden"}>
  //         <h2>{count}</h2>
  //       </Activity>
  //       <button onClick={() => setCount(count + 1)}>Increment</button>
  //       <button onClick={() => setisVisible(!isVisible)}>Toggle</button>
  //     </>
  //   );
  // }


  // 7 ////////////////////

  // const Display = () => {
  //   // const value = useCountCountext()
  //   // console.log('value: ', value);
    
  //   return <Count/>
  // }
  
  // const Count = () => {
  //   const {count} = useCountCountext()
  
  //   return <h2>{count}</h2>
  // }
  
  // function App() {
  //   const [isVisible, setisVisible] = useState(true)
  //   const {setCount} = useCountCountext() //explain why undefined and add throw error
  
    
  //   return (
  //     <>
  //       <Activity mode={isVisible ? "visible" : "hidden"}>
  //         <Display/>
  //       </Activity>
  //       <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
  //       <button onClick={() => setisVisible(!isVisible)}>Toggle</button>
  //     </>
  //   );
  // }
  

  // 8 ////////////////////

  // const Display = () => {
  //   // const value = useCountCountext()
  //   // console.log('value: ', value);
    
  //   return <Count/>
  // }
  
  // const Count = () => {
  //   const {count} = useCountCountext()
  
  //   return <h2>{count}</h2>
  // }
  
  // function App() {
  //   const [isVisible, setisVisible] = useState(true)
  //   const {setCount} = useCountCountext() //explain why undefined and add throw error
  
    
  //   return (
  //     <>
  //       <Activity mode={isVisible ? "visible" : "hidden"}>
  //         <Display/>
  //       </Activity>
  //       <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
  //       <button onClick={() => setisVisible(!isVisible)}>Toggle</button>
  //     </>
  //   );
  // }
  
  // export default App