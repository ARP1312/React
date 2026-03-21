import { useState,useEffect } from "react"



function UseEffectAfterEveryRender() {


  const [count, setCount] = useState(0); 

  useEffect(
      () => {
        console.log('Component is Re-rendered');
        
      }
    )

  return (
    <>
     
        <h2>Count : {count} </h2>

        <button onClick={
            () => setCount(count + 1)
        }>Increment</button>

    </>
  )
}

export default UseEffectAfterEveryRender;