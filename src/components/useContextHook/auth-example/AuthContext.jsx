import { createContext, useState } from "react";


const AuthContext = createContext();   // create context





const AuthProvider = ({children}) => {

   const [isLoggedIn,setIsLoggedIn] = useState(false);   // state varible

   const login = () => setIsLoggedIn(true);
   const logout = () => setIsLoggedIn(false);


   return (

        <>

            <AuthContext.Provider value={{isLoggedIn,login,logout}}> 
                  {children}
            </AuthContext.Provider>
        
        </>

   )

}


export  {AuthProvider,AuthContext};