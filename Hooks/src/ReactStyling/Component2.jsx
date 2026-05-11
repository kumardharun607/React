import React from 'react'
import Styles from "./Style2.module.css";
import Styles1 from "./Style1.module.css"

const Component2 = () => {
    console.log(`Styles${Styles1}`);
    
  return (
    <div>Component2
        <button className={Styles.btn2}>Component 2</button>
        <h1 >Iam styled by Style1.module.css</h1>
    </div>
  )
}

export default Component2