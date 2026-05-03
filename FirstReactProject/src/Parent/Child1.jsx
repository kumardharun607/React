import React from 'react'

const Child1 = ({name,age,phno,skills}) => {
  console.log(skills);
  let a=skills
  a.forEach(element => {
    console.log(element);
    
    
  });
  
  return (
    <>Child1

      <h1>Name:{name}</h1>
      <h1>Age:{age}</h1>
      <h1>Phno:{phno}</h1>
      <h1>Skill 1:{skills[0]}</h1>
      <h1>Skill 2:{skills[1]}</h1>
      <h1>Skill 3:{skills[2]}</h1>
      <h1>Skill 4:{skills[3]}</h1>
      
      
      
        
      
     
    </>
  )
}

export default Child1