import React from 'react'

const InlineReactStyling = () => {
    let outsideinlinecss={
        height:"40px",
        width:"400px",
        backgroundColor:"red",
        borderRadius:"10px"
    }
  return (
    <div style={{
        width:"500px",
        backgroundColor:"orange",
        fontSize:"20px",
        marginLeft:"20px",
        paddingLeft:"20px"
    }
    

    }>inlineStyle
    <div style={outsideinlinecss}> <p>Here Iam coming from outside inline css</p></div>
    <p>Here will use react inline styling</p></div>
  )
}

export default InlineReactStyling