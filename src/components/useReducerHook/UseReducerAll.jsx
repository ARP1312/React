import CheckedOrNot from "./CheckedOrNot"
import CounterSet from "./CounterSet"
import FormFill from "./FormFill"
import myStyle from "./UseReducerAll.module.css";


function UseReducerAll() {
  return (

    <div className={myStyle.useReducemain}>
    
    <hr />
     <h1>useReducer section start here</h1>
    <CheckedOrNot> </CheckedOrNot>

     <hr />
     <CounterSet></CounterSet>
 
     <hr />
     <FormFill></FormFill>

    </div>

)
}

export default UseReducerAll