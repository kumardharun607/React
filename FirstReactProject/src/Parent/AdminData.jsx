import React from 'react'
import { Userdata } from './Userdata'

export const AdminData = () => {
    let userdetails={
        name:"dharun",
        salary:25000,
        role:"Developer",
        address:{
            city:"Chennai",
            pincode:641655
        }
    }
    let display=()=>{
        let userinput=confirm("Are yoy really interested to learn React.js ?")
        if(userinput===true)
        {
            alert("ok Then why you people are not responding ?")
        }
        else{
            alert("Thank you for your Reply")
        }
    }
  return (
    <div>

        <Userdata userdetails={userdetails} userdisplay={display}/>
         




    </div>
  )
}
