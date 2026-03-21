import UselayoutEffectTesting from "./UselayoutEffectTesting"
import UseLayoutEffectHeightMeasure from "./UseLayoutEffectHeightMeasure"
import UseLaoutEffectAnimationFlickeringAvoid from "./UseLaoutEffectAnimationFlickeringAvoid"
import UseLayoutEffectChatSystemHeight from "./UseLayoutEffectChatSystemHeight"
import myStyle from "./UseLayoutEffectAll.module.css"


function UseLayoutEffectAll() {
  return (
    <div className={myStyle.useLayoutEffectMain}>

    <hr />
   <UselayoutEffectTesting> </UselayoutEffectTesting>
  
    <hr />
    <UseLayoutEffectHeightMeasure></UseLayoutEffectHeightMeasure>

    <hr />
    <UseLaoutEffectAnimationFlickeringAvoid></UseLaoutEffectAnimationFlickeringAvoid>

    <hr />
    <UseLayoutEffectChatSystemHeight> </UseLayoutEffectChatSystemHeight>
   
    </div>
  )
}

export default UseLayoutEffectAll