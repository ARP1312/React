import { useRef } from "react";

function UncontrolledForm() {
    
    
    const nameRef = useRef();
    const emailRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name = ",nameRef.current.value);
        console.log("email  = ",emailRef.current.value);
        
    }
    
    return (

        <>
        
<form onSubmit={handleSubmit} > 

   <h2>Uncontrolled form</h2>

   <input type="text" ref={nameRef} placeholder="Name"/>
   <br />
   <input type="email"ref={emailRef} placeholder="email" />
   <br />
   <button type="submit">submit</button>

</form>

        </>
    )
}


export default UncontrolledForm;