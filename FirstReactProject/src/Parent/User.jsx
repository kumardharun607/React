import React from 'react'

const User = (props) => {
  console.log(props);
  let employees=props.employees
  
  return (
    <div>
<ul>
      {
        employees.map(({name,age,role},i)=>{//destructure all five object
          console.log(name);
          console.log(age);
          console.log(role);
          
          
          
          return(
            <li key={i}>
            <div className='card'>
              <h1>Name:{name}</h1>
              <h1>Age:{age}</h1>
              <h1>Role:{role}</h1>

            </div>
            </li>

          )
        })
      }
</ul>


      
    </div>
  )
}

export default User