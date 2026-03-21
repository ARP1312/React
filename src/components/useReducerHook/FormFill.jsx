import { useReducer } from "react"

function FormFill() {
  
    function reducerFunction(state, action) {
        
        console.log(state);
        
        
        return {
            ...state,
            [action.name]:action.value
        }
    }
    
    
    const [formData, newDispatch] = useReducer(reducerFunction,{
        username:'',
        email:''
    })
 
    function handleChange(e) {
        newDispatch(
            {
                name:e.target.name,
                value: e.target.value
            }
        )

        console.log('name =>',e.target.name,'value ->',e.target.value);
        
    }

  
    return (

<>

<input type="text" 
       name="username" 
       placeholder="User name" 
       value={formData.username}
       onChange={handleChange} />


<input type="email" 
       name="email" 
       placeholder="Email" 
       value={formData.email}
       onChange={handleChange} />


       <p>{formData.username} - {formData.email}</p>

</>

)
}

export default FormFill