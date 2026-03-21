import { useState } from "react";

const MultipleStates = () => {

    const[name,setName] = useState('Ronaldo');
    const[age,setAge] = useState(18);

    return(
 

         <>
                
                <hr />
                <h1>Multiple states</h1>

                <button onClick={()=> setName('Messi')}>Change Name</button>

                <button onClick={()=> setAge(age + 1)}>Change Age</button>

                 <h3>Name  :- {name}</h3>
                 <h3>Age :- {age}</h3>
 
         </>

    );
     
};


export default MultipleStates;