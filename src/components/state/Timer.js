import React, { useState } from 'react'

 function Timer() {
   const [toggle,setToggle]=useState(false)




  return (
    <div>
      <button onClick={()=>{
       setToggle(!toggle);

      }}>click</button>

      {toggle&&}
    </div>
  )
}

export default Timer
