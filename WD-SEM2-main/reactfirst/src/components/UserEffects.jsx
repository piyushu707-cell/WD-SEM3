import React, { useEffect, useState } from 'react'

const UseEffectEx = () => {
    const [count,setCount]  = useState(0);
    const [name,setName] = useState("KIET");
    const updateCount = () => {
      setCount(count+1);
    };
    useEffect(()=>{
      alert("NAme changed to"+name)
    },[])

  return (
    <div className='d-flex flex-column hustify-content-center' style={{height:"20px", width:"20px"}}>
      <h2>UseEffect Hook Example</h2>
      <h2>Count ={count}</h2>
      <button className='btn btn-primary' 
      onClick={()=>setCount}>Increase</button>
      <button className='' onClick={()=>setName("MCA KIET")}></button>
    </div>
  )
}

export default UseEffectEx