import { useContext } from "react";
import { carContext } from "./ParentContext";

function GrandChildContext() {
    
    const newCar2 = useContext(carContext);
    
    return (

        <>

             <h3>Car: <u>{newCar2?.[1]}</u> is selected</h3>      {/*render single value from array using optional chaining*/}
        

             car list = {
                
                newCar2.map((carItem) => (

                    <div  key={carItem}> {carItem}</div>
                ) )

                }
        </>
    )
}

export default GrandChildContext;