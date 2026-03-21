import { createPortal } from "react-dom"

function PassInBody() {
  return (

<>


<h4>simple component</h4>

{createPortal( <h4>createPortal component</h4>, document.body  )}

</>


)
}

export default PassInBody