import { useState } from "react";

const KgPractice = () => {

let textStateArr = useState('Enter the food item here');

let textShow = textStateArr[0];

let setTextState = textStateArr[1];


const changeData = (evt2) => {
    
   let final =  setTextState(evt2.target.value);
    
}


return(
   
<>
  
  
    <input type="text" value={textShow} onChange={changeData}/>
 
    <p>{textShow}</p>
 
</>


);


};



export default KgPractice;