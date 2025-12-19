import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(15)
   const adds =()=>{
    // console.log("clicked", count);
    count = count+1;
    setCount(count);
   }
   const remove =()=>{
    if(count>=1){
    setCount(count-1);
    }
   }

  return (
    <>
    <div className="flex flex-col items-center justify-center h-screen bg-red-900 text-white">
      <h1 className="text-5xl font-bold text-red-500">🚀 Tailwind CSS is Working!</h1>
      <p className="mt-4 text-lg text-gray-300">If you see this text styled, Tailwind setup is done ✅</p>
    </div>
    
      <h1>helllo new code</h1>
      <h2>counter value {count}</h2>
      <button onClick={adds}>Add value</button>
      <br />
      <button onClick={remove}>remove value </button>
    </>
  )
}

export default App
