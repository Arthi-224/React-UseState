import React, { useState } from 'react'

 function Effect() {
   const[count1,setCount1]=useState(0)
   const[count2,setCount2]=useState(0)
   

const handleIncre=()=>{
setCount1((prev)=>prev+1)
}
const handleDecre=()=>{
setCount2((prev)=>prev-1)
}


  return (
    <div>
      <>
      <div>
      <h1>count:{count1}</h1>
      <button onClick={handleIncre}>touch</button>


    </div>
    <div>
      <h1>count:{count2}</h1>
      <button onClick={handleDecre}>touch</button>

      
    </div>
    </>
    </div>
    
  )
}
export default Effect
