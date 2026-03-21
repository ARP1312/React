import PassInBody from "./PassInBody"
import PassDirectComponent from "./PassDirectComponent"
import myDesign from "./CreatePortalAll.module.css"



function CreatePortalAll() {
  return (
    <div className={myDesign.createPortalMain}>
  
    <hr />
    <h1>createPortal section start from here.</h1>

    <PassInBody> </PassInBody>

    <hr />
    <PassDirectComponent> </PassDirectComponent>


    </div>
  )
}

export default CreatePortalAll