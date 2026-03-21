import { createPortal } from "react-dom"

function PassDirectComponent() {
  return createPortal(

    <h4>Pedri is the best midfielder</h4>,
    document.querySelector("#testRoot") 

)

}

export default PassDirectComponent