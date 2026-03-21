import { useState } from "react";
import Children2 from "./Children2";


function Parent2(params) {
    
    const [text,setText] = useState("");
    
    return (
        <>
  
           <Children2 onChange={setText}> </Children2>
           <h2>Typed : {text} </h2>
        </>
    )
}

export default Parent2;