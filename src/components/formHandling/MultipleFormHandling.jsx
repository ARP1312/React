import { useState } from "react";

function MultipleFormHandling() {
   
    const[FormData,setFormData] = useState({
                                             name:"",
                                             email:"",
                                             age:"" })


    
    
    
    const handleFormSubmit = (e) => {
     
        e.preventDefault()
        console.log("form data: ",FormData)
 
        
    }



    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({...prev,[name]: value }))
    }
    

return(

    <>
<form onSubmit={handleFormSubmit}>
  <h2>Form handling</h2>
 
 <label>Name:</label>
 <input
       name="name" 
       type="text" 
       value={FormData.name}
       onChange={handleChange}       
 />

 <br />

 <label>Email:</label>
 <input
        name="email"  
        type="email" 
        value={FormData.email}
        onChange={handleChange} 
 
 />
 <br />


 <label>Age:</label>
 <input 
       name="age"     
       type="number" 
       value={FormData.age} 
       onChange={handleChange} 

 />


<br />

<button type="submit">Submit</button>
 
</form> 
        
    </>
)

}


export default MultipleFormHandling;