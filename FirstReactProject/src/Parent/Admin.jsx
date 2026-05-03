import React from 'react'

import User from '../User'
import { Demouser } from './Demouser'

const Admin = props => {

    let employee1={
        name:"sri",
        age:22,
        role:"developer"
    }
    let employee2={
        name:"rokesh",
        age:22,
        role:"python developer"
    }
    let employee3={
        name:"maari",
        age:22,
        role:"java developer"
    }
    let employee4={
        name:"sakthi",
        age:22,
        role:"Associate engineer"
    }
    let employee5={
        name:"selva",
        age:22,
        role:"support Engineer"
    }
  return (
    <div>

        
        <Demouser employees={[employee1,employee2,employee3,employee4,employee5]}>

            <h1>iam From Admin as Children....👶👶👶</h1>
            <p>Iam also comming with my brother from admin....👩‍🦰👩‍🦰👩‍🦰</p>
        </Demouser>
        
        
    </div>
  )
}


export default Admin