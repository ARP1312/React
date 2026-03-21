import { useCallback, useState } from "react"
import UseCallbackChild from "./UseCallbackChild";

function UseCallbackParent() {
  
    const [count,setCount] = useState(0);


    const handleClick = useCallback(() => {
        console.log('Button clicked');
        
    }, [])
  
    return (

<>


<h3>Count : {count}</h3>

<button onClick={() => setCount(count + 1)}>Parent button</button>

<UseCallbackChild click={handleClick}> </UseCallbackChild>


</>

)
}

export default UseCallbackParent