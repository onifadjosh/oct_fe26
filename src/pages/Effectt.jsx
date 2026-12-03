import React, {useEffect, useState } from 'react'

const Effectt = () => {
    const [number, setnumber] = useState(0)
    const [name, setname] = useState("pam")

   useEffect(()=>{
    console.log("use effect ran");
    
   }, [number, name])
    
  return (
    <div>
        <button className='btn btn-danger' onClick={()=>setnumber(number+1)}>
            <h1>{number}</h1>
        </button>

        <button className='btn btn-danger' onClick={()=>setname("Josh")}>
            <h1>{name}</h1>
        </button>
    </div>
  )
}

export default Effectt