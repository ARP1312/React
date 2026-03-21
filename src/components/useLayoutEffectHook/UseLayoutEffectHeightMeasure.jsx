import { useState, useRef, useLayoutEffect } from "react"

function UseLayoutEffectHeightMeasure() {
  
  
     const boxref = useRef(null);
     const [height,setHeight] = useState(0);


     useLayoutEffect( () => {
        setHeight(boxref.current.clientHeight)
     }, [])
   
    return (
    <div>

        <div ref={boxref} style={{width:'200px', padding:'20px', background:'#eee'}}>
            Hello world! measure me.
        </div>


      <p>Height: {height}</p>

    </div>
  )
}

export default UseLayoutEffectHeightMeasure