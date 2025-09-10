import React, {  useEffect, useState } from 'react'
import'./state/git.css'

 function Git() {
  const[users,setUsers]=useState([])
  const[loading,setloading]=useState(true)
  


async function fetching(){
  try{
   const response= await fetch('https://api.github.com/users');
   const format=await response.json();
   setUsers(format)
   setloading(false)


  }catch(error){
    setloading(false)
  }

}

useEffect(()=>{
    setTimeout(() => {
         fetching();
    },3000);  
    
},[])

if(loading){

 return<p>Loading....</p>





}
if(!loading){


  return (
    <div>
        <h1>useState&useEffect</h1>
      <h2>Github users list:</h2>
      <ul className='photo'>
        {users.map((user)=>{
           const{id,avatar_url,login}=user;

        return (
            <li key={id}>
          <img src={avatar_url} alt={login}></img>


           </li>

        )

        })
        
        
        }
      </ul>
      <hr></hr>
    </div>
  )
}}
export default Git
