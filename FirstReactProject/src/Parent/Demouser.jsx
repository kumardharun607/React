import React from 'react'

export const Demouser = (props) => {
  console.log(props);
  let employees=props.employees
  
  return (
    <div>

        {props.children[0]}
        {props.children[1]}
<ul>
      {
        employees.map(({name,age,role},i)=>{//destructure all five object
          console.log(name);
          console.log(age);
          console.log(role);
          
          
          
          return(
            
            <div key={i} className='card'>
              <h1>Name:{name}</h1>
              <h1>Age:{age}</h1>
              <h1>Role:{role}</h1>

            </div>
            

          )
        })
      }
</ul>


      
    </div>
  )
}
