import WithoutUseMemo from "./WithoutUseMemo"
import WithUseMemoHook from "./WithUseMemoHook"
import UseMemoParent from "./UseMemoParent"
import myDesign from "./UseMemoAll.module.css"

function UseMemoAll() {
  return (
    <div className={myDesign.useMemoMain}>
            <hr />
           <h1>useMemo section start here</h1>
         
           <WithoutUseMemo> </WithoutUseMemo>

           <hr />
           <WithUseMemoHook></WithUseMemoHook>

           <hr />
           <UseMemoParent> </UseMemoParent>
    </div>
  )
}

export default UseMemoAll