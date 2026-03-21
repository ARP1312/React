import { useContext } from "react";
import { companyContext } from "./ParentContext";

function GreatGrandChildContext() {
        
    const {company,product} = useContext(companyContext);      // object destructuring
    
    return (
        <>
             <hr />
  
            <h3>Phone company = {company} & product = {product}</h3>
        </>
    )
}


export default GreatGrandChildContext;