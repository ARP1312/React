import React from 'react'

function UseCallbackChild({click}) {
  
    console.log('usecallbackChild rendered');
    
  
    return (

    <>
    
     <button onClick={click}>Child button</button>
    
    </>


)
}

export default React.memo(UseCallbackChild)