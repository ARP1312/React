import { useParams } from "react-router-dom"


function CompValueRender() {
  
    console.log(useParams());

    const {id} = useParams()



    
  
  return (
<> 

  <h2>User profile for ID : {id}</h2>

</>

)
}

export default CompValueRender