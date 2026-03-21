import { useState, useCallback } from "react"

function UseCallbackCounter() {

    const [counter,setCounter] = useState(0);


    const increment = useCallback(() => {
 
          setCounter((prev) => prev + 1);
          
             
    
    }, [])

return (
<>

<h3>Count : {counter}</h3>

<button onClick={increment}>Increment</button>

</>

)
}

export default UseCallbackCounter