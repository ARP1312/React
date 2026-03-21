import React from "react";

function ConditationalRenderingLogicalop() {
    
    let players1 = [];
    let players2 = ['Ronaldo', 'Messi', 'Yamal', 'Beckham', 'Mbappe'];



return (

    <>

     <h1>Players are here</h1>
         {players1.length === 0 && <h3>This is my favourite squad.</h3>}
      <ul className="list-group">
        
        {players1.map((item5) => (
            <li className="list-group-item">{item5}</li>
        ))}
        
      </ul>


<hr />


     <h1>My Team</h1>
     
     {players2.length === 0 && <h3>This is my favourite squad</h3> }
 
 
        <ul className="list-group">
        
        {players2.map((item6) => (
            <li className="list-group-item">{item6}</li>
        ))}
        
      </ul>




      
    </>
);

}




export default ConditationalRenderingLogicalop;