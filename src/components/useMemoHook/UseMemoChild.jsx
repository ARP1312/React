

function UseMemoChild({userProp}) {
  
   console.log('Child rendered');
   

  
    return (

 <>
  

  <h3>User name : {userProp.name}</h3>
   <h3>User age : {userProp.age}</h3>

 
 </>

)
}

export default UseMemoChild