import style2 from "./CountryItems.module.css";
import { useState } from "react";

const CountryItems = ({myItem}) => {


let bookPlace;

let [activeItems,setActiveItems] = useState([]);

bookPlace = activeItems.includes(myItem);



let myButton = (myItem) => {
    
    console.log(bookPlace);
    
    let newBook = [...activeItems,myItem];
    setActiveItems(newBook);
    
    
}


    return(
                         
        <>

            <li className={`list-group-item ${bookPlace && 'active'}`}>    
                         
                            
                            {myItem}
                             
                            <button className={style2.countryListButton}  onClick={(evt) => myButton(myItem,evt)} >Book</button>

                                 
            </li>
        
        </>
                  
         
                            
        

    );

}



export default CountryItems;