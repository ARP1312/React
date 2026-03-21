import Child3 from "./Child3";
import Display from "./Display";
import { useState } from "react";


function Parent3() {
    
    const [text,setText] = useState('');
    
    return (

        <>
          <Child3 onChange={setText}> </Child3>
          
          <Display value={text}> </Display>

        </>
    )
}

export default Parent3;