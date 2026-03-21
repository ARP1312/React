import { useReducer } from "react"


function CounterSet() {
  
  function myStateSetterFunction(myState, action) {

    switch(action.type){

        case "increment":
            return {count: myState.count + 1}
        case "decrement":
            return {count: myState.count - 1}
        case "reset":
            return {count: 0 }
        default:
            return myState;

    }
    

  }

  const [myState, myDispatch] = useReducer(myStateSetterFunction,{count:0});
  
    return (

<>

  <h2>Count : {myState.count}</h2>
  
  <button onClick={() => myDispatch({type : 'increment'})}  >+</button>
  <button onClick={() => myDispatch({type : 'decrement'})}  >-</button>
  <button onClick={() => myDispatch({type : 'reset'})}  >Reset</button>


</>

)
}

export default CounterSet