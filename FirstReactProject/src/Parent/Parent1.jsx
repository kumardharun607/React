import React from 'react'
import Child1 from './Child1'

const Parent1 = () => {
  return (
    <div>Parent1
      <hr />

      <Child1 name="Dharun" age={22} phno={765675464} skills={["html","css","js","java"]}/>



    </div>
    

  )
}

export default Parent1