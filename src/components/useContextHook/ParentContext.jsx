import { createContext } from "react";
import ChildContext from "./ChildContext";
import GrandChildContext from "./GrandChildContext";
import GreatGrandChildContext from "./GreatGrandChildContext";
import myStyle from "./ParentContext.module.css"; 


export const newContext = createContext();   // create context and export 
export const carContext = createContext();
export const companyContext = createContext();

function ParentContext() {
    
    const newCar = "Lamborghini";
    const newCar2 = ['Bugatti','Pagani','Mclearn','Ferrari'];
    const companyAndProduct = {
        
          company:'Apple' ,
          product:'Iphone17'
        
        };

    return (

        <div className={myStyle.mainParentContext}>
             
             <h1 className={myStyle.headingClass}>useContext section start from here </h1>
             
              <newContext.Provider value={newCar}>
 
                    <ChildContext> </ChildContext>         {/* providing the context */}
  
              </newContext.Provider>
             


             <carContext.Provider value={newCar2}>

                <GrandChildContext> </GrandChildContext>
  
             </carContext.Provider>

        

             <companyContext.Provider value={companyAndProduct}>
                  <GreatGrandChildContext></GreatGrandChildContext>
             </companyContext.Provider>


        </div>
    )
}

export default  ParentContext;