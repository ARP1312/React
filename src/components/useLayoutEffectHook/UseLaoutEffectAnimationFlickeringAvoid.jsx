import { useRef, useLayoutEffect } from "react"

function UseLaoutEffectAnimationFlickeringAvoid() {
  
    const boxRefnew = useRef(null);

    useLayoutEffect(
        () => {
              
              const allDiv =  boxRefnew.current

              const width = allDiv.offsetWidth;
              
              allDiv.style.transform = `translateX(${width}px)`

            },[])
  
    return (

    <>
    
    <div ref={boxRefnew} style={{
         padding:'30px',
         background:'red',
         transition:'3s'
    }}>
        Animated box
    </div>





    </>
  )
}

export default UseLaoutEffectAnimationFlickeringAvoid