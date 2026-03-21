import { useState,useEffect } from "react"




function UseEffectOnce() {

  const [count2, setCount2] = useState(0); 

  useEffect(  () => { 
              console.log('second component Re-rendered')} , [] )

  return (

  <>
          <h2>Count : {count2} </h2>
          
          <button 
            onClick={
                () => {
                    setCount2(count2 + 1)
                }
            }
           
          >Increment</button>
  </>

)
}

export default UseEffectOnce;