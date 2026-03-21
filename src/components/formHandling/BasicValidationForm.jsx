import { useState } from "react";

function BasicValidationForm() {
 
const[name,setName] = useState('');    
const[email,setEmail] = useState('');    
const[error,setError] = useState('');    

function handleSubmit(e) {
    e.preventDefault();
     
    if (!name || !email) {
        setError('Please fill the all details!');
    }else{
        setError('');
        console.log('Form submitted : ',{name,email});
        alert('Form submitted successfully')
    }

}

    return(

        <>
        
<form onSubmit={handleSubmit}>
<h1>Validation form</h1>
    <label >name : </label>
    <input 
          type="text" 
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)} 
          />

<br />
   <label >email : </label>
    <input 
          type="email" 
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} 

          />
<br />

{error && <p style={{color:'red'}}>{error}</p> }
    <button type="submit">Submit</button>

</form>
        </>
    )
}

export default BasicValidationForm;