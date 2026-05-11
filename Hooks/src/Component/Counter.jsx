import React, { useState } from 'react'

const Counter = () => {
    let [count,setCount]=useState(0)

    let increase=()=>{
        setCount(count+1)
    }
    let decrease=()=>{
        setCount(count-1)

    }
    let reset=()=>{
        setCount(0)
    }
  return (
    <div className='Counterstate'>

        <h1>Count:{count}</h1>
        <button onClick={increase}>Increament</button>
        <button onClick={decrease}>Decreament</button>
        <button onClick={reset}>Reset</button>


    </div>
  )
}

export default Counter