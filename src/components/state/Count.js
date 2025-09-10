import React from 'react'
import { useState } from 'react';
import './count.css'

 function Count() {

const[Increse,setincrese]=useState(0);
  
  

  const handleincrement=()=>{
    setincrese((prev)=>prev+1)
   
  }
  const handledecrement=()=>{
    setincrese((prev)=>prev-1)
   
  }
  const handlereset=()=>{
    setincrese(0)
   
  }




  return (
    <div className='cou'>
      <h1>useState</h1>
      <h2>count:{Increse}</h2>
      
   <button className='button' onClick={handleincrement}>Increse</button>
   <button className='button'  onClick={handledecrement}>decrese</button>
   <button className='button'   onClick={handlereset}>reset</button>
   <br></br>
   <br></br>
   <br></br>
   <hr></hr>





    </div>
  )
}
export default Count
