import UseCallbackCounter from "./useCallbackCounter"
import UseCallbackParent from "./UseCallbackParent"
import myStyle from './UsecallbackEvery.module.css'


function UsecallbackEvery() {
  return (
    <div className={myStyle.usecallbackmain}>
     
     <h1>useCallback section start here</h1>
    <UseCallbackCounter> </UseCallbackCounter>

    <hr />
    <UseCallbackParent></UseCallbackParent>

    </div>
  )
}

export default UsecallbackEvery