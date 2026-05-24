import React, { useState } from 'react'

const App = () => {
  const [counter, setCounter] = useState(0);
  const increaseValue = () =>{
    setCounter(counter + 1)
  }
   const decreaseValue = () =>{
    if(counter > 0)
    {
      setCounter(counter - 1)
    }
    
  }
  const resetValue = () =>{
    setCounter(0)
  }
  return (
    <div className='flex flex-col justify-center items-center h-screen w-full gap-4 bg-slate-800 text-white'>
      <h1 className='text-4xl font-bold'>Counter App</h1>
      <h4 className='text-6xl my-4 bg-orange-500 px-6 py-2 rounded-lg'>{counter}</h4>
      <div className='flex gap-4'>
        <button className='bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md transition-all' onClick={increaseValue}>Increase</button>
        <button className='bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition-all' onClick={decreaseValue}>Decrease</button>
         <button className='bg-blue-600 hover:bg-red-700 px-4 py-2 rounded-md transition-all' onClick={resetValue}>Reset</button>
      </div>

    </div>
  )
}

export default App
