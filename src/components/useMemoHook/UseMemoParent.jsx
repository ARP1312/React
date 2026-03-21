import UseMemoChild from "./UseMemoChild"
import { useState, useMemo } from "react"
import DoNotRenderChild from "./DoNotRenderChild";

function UseMemoParent() {
  
  const [count, setCount] = useState(0);
 
  const user = useMemo(() => ({name:'Sherlock holmes', age:20}), []);

  console.log('Parent rendered');
  
    
  
    return (

     <>
     
         <h2>Parent count : {count} </h2>

         <button onClick={() => setCount(count + 1)}>Increase count</button>
     
         <UseMemoChild userProp={user}> </UseMemoChild>

         <hr />
         <DoNotRenderChild userProp2={user}> </DoNotRenderChild>
     </>

)
}

export default UseMemoParent