import React from 'react'

export const Child = (props) => {
  return (
    <div>Child

        <h1>Username:{props.username}</h1>
        <h1>Age:{props.age}</h1>
        <h1>status:{props.status}</h1>
        <h1>isMarried:{props.isMarried}</h1>
        <h1>isChild:{props.isChild}</h1>
        

    </div>
  )
}
