import React from 'react'

const ListRendering = () => {

    let skills=["React","Java","SQL","Advanced Java","Spring","Spring Boot","Js"]
  return (
    <div>
        <h1>List Rendering in react js</h1>
        <ol>
            {
                skills.filter((skill,index)=>{
                    console.log(`skill-${skill}-----index:${index}`);
                    return(
                        <li key={index}>{skill}</li>
                    )
                    
                })


            }
            
            
        </ol>



    </div>
  )
}


export default ListRendering