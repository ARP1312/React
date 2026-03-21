import eventStyles from './HandlingEvents.module.css'
import Product from './Product';
import React from 'react';

let textToShow = 'Select food items and buy it.';


const foodInput = (event1) => {
    console.log(event1.target.value);

    textToShow = event1.target.value;
}


const HandlingEvents = ({ myevents}) => {
    return (

        <>
        <h1>Handling Events</h1>
            <ul className={`${eventStyles.eventContainer} list-group`}>
                  
                
                <input type="text" placeholder='Enter food item here' className={eventStyles.inputChange} onChange={foodInput}/>
                
                <p>{textToShow}</p>

                
                {myevents.map((item1) => (
                    
                          <React.Fragment key={item1}>
                                    
                                    <Product   singleP = {item1}  doubleP = {item1}> </Product>

                          </React.Fragment>
                        
          

                        
                    

                ))}

                
            </ul>
        </>

    );
}


export default HandlingEvents;