import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <div>
        <Child name = "abdul"
               email = "abdul@gamil.com"
               mobile = {989387282839}
               mark = {[92,93,95,97,98]}
               dept = {{
                    PL : "JavaScript",
                    Stack : "MERN"
               }}
               isActive = {true}
               />
        <Child name = "hari"
               email = "hari@gamil.com"
               mobile = {9282728299}
               mark = {[92,93,95,97,98]}
               dept = {{
                    PL : "JavaScript",
                    Stack : "MERN"
               }}
               isActive = {false}
               />
    </div>
  )
}

export default Parent