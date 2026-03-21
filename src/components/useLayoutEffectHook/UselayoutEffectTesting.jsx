import { useEffect, useLayoutEffect } from "react"


function UselayoutEffectTesting() {
  
  useEffect(() => {
    console.log('useEffect message run');
    
  },[])



  useLayoutEffect(() => {
    console.log('useLayoutEffect message run');
    
  },[])
  
  
  
  
    return (

 
    <>
    
    <h1>UseLayoutEffect section start here</h1>

    
    </>
     
)
}

export default UselayoutEffectTesting