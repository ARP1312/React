import { useNavigate } from "react-router-dom"


function ReactNavigate() {
  
  const navi = useNavigate();

  const goTocomp3 = () => {
    navi('/comp3')
  }
  
    return (

<>

  <button onClick={goTocomp3}>Go to component3</button>

</>

)
}

export default ReactNavigate