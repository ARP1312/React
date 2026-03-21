import { useState } from "react";

function AdvancedFormHandling() {
    

    const[AdvFormData,setAdvFormData] = useState({
                                             gender:"",
                                             agree:false,
                                             country:"India" })

    const handleAdvSubmit = (e) => {
     
        e.preventDefault()
        console.log("Advanced form data: ",AdvFormData)
 
        
    }



    const handleAdvChange = (e) => {
        const {name,type, value, checked} = e.target;
        setAdvFormData((prev) => ({...prev,[name]: type === "checkbox" ? checked:value}))
    } 
    

    return (

<>
           
   <form onSubmit={handleAdvSubmit}> 
 
        <h2>Advanced form handling</h2>

        <label>
            <input 
                  type="radio" 
                  name="gender" 
                  value="male"
                  checked={AdvFormData.gender === "male"}
                  onChange={handleAdvChange} />
            male
        </label>

        <label>
            <input type="radio" 
                   name="gender" 
                   value="female"
                   checked={AdvFormData.gender === "female"}
                   onChange={handleAdvChange}                   
                   />
            female
        </label>
<br />

<label >
    country
        <select name="country" value={AdvFormData.country} onChange={handleAdvChange} >

            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>

        </select>


</label>

<br />

<label>

 <input
       type="checkbox"  
       name="agree"
       checked={AdvFormData.agree}  
       onChange={handleAdvChange} />

I agree to terms and conditions.

</label>

<br />

<button type="submit">Submit</button>



   </form>






</>

    )
}



export default AdvancedFormHandling;