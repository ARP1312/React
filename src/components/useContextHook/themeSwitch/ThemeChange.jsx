import {  useState } from "react";
import ThemeContext from "./ThemeContext";
import Toolbar from "./Toolbar";

function ThemeChange() {
    
    const [theme,setTheme] = useState('light');     // state varible
    
    return (

        <>
            
            <ThemeContext.Provider value={{theme,setTheme}}>  
 
                       <Toolbar></Toolbar>
            
            </ThemeContext.Provider>

        </>
    )
}


export default ThemeChange;