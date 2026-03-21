import { useContext } from "react";
import { newContext } from "./ParentContext";
import { companyContext } from "./ParentContext";


function ChildContext() {
    
    const newCar = useContext(newContext);            // consuming the context

    return (

        <>

            <hr />

            <h1>my favourite car is {newCar}</h1>

 
        
        </>
    )
}


export default ChildContext;