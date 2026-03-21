import React from 'react'

const DoNotRenderChild = React.memo(({userProp2}) => {
   
    console.log('Another Child rendered.');
    
  
    return (
    <>
         <h3>User : {userProp2.name}</h3>
         <h3>age  : {userProp2.age}</h3>
    </>
  )
}) 

export default DoNotRenderChild