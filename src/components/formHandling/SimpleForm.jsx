import { useState } from "react";

 


function SimpleForm() {
    
const[name,setName] = useState("")
const[email,setEmail] = useState("")



const handleSubmit = (evt) => {
 
    evt.preventDefault()
    console.log("Name: ",name)
    console.log("Email: ",email)
    
    
}
  return(

<>
 <form onSubmit={handleSubmit}>
  <h2>Form handling</h2>
 
 <label>Name:</label>
 <input 
       type="text" 
       value={name} 
       onChange={(evt2) => setName(evt2.target.value) } />

 <br />

 <label>Email:</label>
 <input 
       type="email" 
       value={email} 
       onChange={(evt2) => setEmail(evt2.target.value) } />


<br />

<button type="submit">Submit</button>
 
</form> 
 
</>

  )

}



export default SimpleForm;