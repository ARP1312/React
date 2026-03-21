import { useState, useMemo } from "react"

function WithUseMemoHook() {

  const [count2,setCount2] = useState(0);
  const [text2,setText2] = useState('');
  

  const expensiveCalculation2 = (num) => {
    console.log('Running expensive calculation2');

    let total = 0;
    for(let i = 0; i < 1; i++){
        total += i;
    }
    return total + num;
  }
  

  const result = useMemo(() => expensiveCalculation2(count2),[count2]  );


return (

<>


  <h2>with useMemo Result: {result} </h2>
  <button onClick={() => setCount2(count2 + 1)}>Increment</button>

  <input type="text" value={text2} onChange={(e) => setText2(e.target.value)} />

  <p>Count : {count2}</p>




</>


  )
}

export default WithUseMemoHook