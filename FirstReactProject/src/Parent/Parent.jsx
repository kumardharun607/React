import React from 'react'
import { Child } from './Child'

const Parent = () => {
  
  return (
    <div>Parent
      <hr />
      <Child username={"John"} age={20} 
      status={true} isMarried={null} isChild={undefined}/>
      
    </div>
  )
}

export default Parent