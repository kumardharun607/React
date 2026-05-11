import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'

const Election = () => {
    let divref=useRef()
    let [party,setParty]=useState("DMK")
    let [CM,setCM]=useState("M.K.Stalin")
    let [seats,setSeats]=useState(58)

    let changeRuler=()=>{
        setParty("TVK")
        setCM("J.Vijay(🤴)")
        setSeats(105)
        // divref.current.backgroundColor="linear"
    }
  return (
    <div className='outerElection'>
        <div className='Election'>

        <h1>PARTY:{party}</h1>
        <h1>CM:{CM}</h1>
        <h1>SEATS:{seats}</h1>
        <button onClick={changeRuler}>Change Ruler</button>
        </div>




    </div>
  )
}

export default Election