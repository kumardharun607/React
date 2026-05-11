import React from 'react'
import Styles from "./Style1.module.css";

const Component1 = () => {
    console.log(Styles);
    
  return (
    <div>Component1
        <button className={Styles.btn1}>Component 1</button>
         <h1 >Iam styled by Style2.module.css</h1>
    </div>
  )
}

export default Component1