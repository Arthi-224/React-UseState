import React, { useState } from 'react'
import data from'../../data/Dataset.js';
import'./cart.css'

 function Cart() {
    const[total,setTotal]=useState(data.length)
    const [products,setProducts]=useState(data)

const handledeleteall=()=>{
   setProducts([]);
   setTotal(0)

}

const handledelet=(id)=>{
     const update=products.filter((x)=>x.id !== id)
     setProducts(update)
     setTotal(update.length)



}
 const handleset=()=>{
      setProducts(data)
      setTotal(data.length)






 }

  return (
    <div>
        <h1>useState</h1>
      <h2>Item in Cart:{total}</h2>
     { products.map((product)=>{
        return(
         <div className='pro' key={product.id}>
          <p>{product.product},{product.price}</p>
          <button className='del' onClick={()=>{handledelet(product.id)}}>delete</button>

         </div>
        )

     })}
     <button className='all' onClick={handledeleteall}>Delete all</button>
     <div>
     <button className='set' onClick={handleset}>Reset</button>
     </div>
     <hr></hr>
    </div>
    
  )
}

export default Cart
