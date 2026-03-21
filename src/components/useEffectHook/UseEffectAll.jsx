import UseEffectAfterEveryRender from "./UseEffectAfterEveryRender";
import UseEffectOnce from "./UseEffectOnce";
import UseEffectForSpecific from "./UseEffectForSpecific";
import Timer from "./Timer";
import WindowSizeTracker from "./WindowSizeTracker";
import RenderAPI from "./RenderAPI";
import myDesign from './UseEffectAll.module.css';


function UseEffectAll() {
  return (
  <> 
    <div className={myDesign.useeffectmain}>
            <hr />
            <h1>useEffect section start here</h1>
             <UseEffectAfterEveryRender> </UseEffectAfterEveryRender>

             <hr />
             <UseEffectOnce> </UseEffectOnce>

             <hr />
             <UseEffectForSpecific> </UseEffectForSpecific>

             <hr />
             <Timer></Timer>

             <hr />
             <WindowSizeTracker></WindowSizeTracker>



    </div>


    <div>

                          <RenderAPI></RenderAPI>


    </div>

</>


)
}

export default UseEffectAll;