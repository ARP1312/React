import { useState, useEffect } from "react";




function WindowSizeTracker() {

  const [width, setWidth] = useState(window.innerWidth);

  useEffect( () => {

     const handleResize = () => {
        setWidth(window.innerWidth)
     }

     window.addEventListener('resize',handleResize)

     return () => {
     window.removeEventListener('resize',handleResize)
     console.log('Unsubscribed from resize event');
     
        
     }

  } ,[])

  return (
    <>
     <h1>window width tracker</h1>
     <h3>width: {width}</h3>
    
    </>
  )
}

export default WindowSizeTracker