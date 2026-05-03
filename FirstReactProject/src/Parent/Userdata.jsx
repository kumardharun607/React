import React from 'react'

export const Userdata = (props) => {
    let {name,salary,role,address:{city,pincode}}=props.userdetails

    console.log(props);
    console.log("******************************************");
    console.log(props.userdisplay);
   let display=props.userdisplay
     console.log("******************************************");
     console.log(display);
     
    let a=["tamil","English","Hindi"]
    function abc()
     {
            a.map((e,i)=>{
               return( <h2 key={i}>{e}</h2>)
            })
        }
    
    
  return (
    <div>


        <h1>User Details 👇</h1>
        <h2>Name:{name}</h2>
        <h2>Salary:{salary}</h2>
        <h2>Role:{role}</h2>
        <h2>Address.........</h2>
        <h2>City:{city}</h2>
        <h2>Pincode:{pincode}</h2>
        <br />
        <button onClick={()=>{display()}}>Click For Response</button>
         

        
        {
            a.map((e,i)=>{
              
               return( <h2 key={i}>{e}</h2>)
            })
        }
      
       

    </div>
  )
}
