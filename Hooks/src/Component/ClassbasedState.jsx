import React, { Component } from 'react'

//rcc
export default class ClassbasedState extends Component {
    constructor(props){
        super(props)
        console.log(this);//current instance of the class
        
        this.state={
            count:0
        }
    }
        increament=()=>{
            this.setState({count:this.state.count+1})

    }

        

    
  render() {
    return (
      <div>
        <h1>Counter demo with Class based Component</h1>
        <h2>Count:{this.state.count}</h2>
        <button onClick={this.increament}>Increament</button>
        





      </div>
    )
}
}

