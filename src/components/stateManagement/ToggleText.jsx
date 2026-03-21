import { useState } from "react";

const ToggleText = () => {

const [isVisible,setIsVisible] = useState(false);


return (


     <>

      <hr />
      <h3>Toggle text</h3>
      
      {isVisible && <p>Here are the secret message you found.</p>}

        <button onClick={ () => setIsVisible(!isVisible)}> 

            {isVisible ? 'Hide' : 'Show'}

        </button>

        
     </>

);





};



export default ToggleText;
