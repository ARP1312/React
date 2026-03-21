import { useReducer } from "react"


function CheckedOrNot() {
  
  const [check,toggle] = useReducer((checked) => !checked, false);


  return (
<>
 
   <input type="checkbox" checked={check} onChange={toggle} />

   {check ? "Checked" : "unchecked"}





</>

)
}

export default CheckedOrNot