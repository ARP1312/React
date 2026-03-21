import { createContext,useContext } from "react";

const myContext = createContext();


function SingleContext() {

    const user = 'David beckham';
    return(
        <>
               <myContext.Provider value={user}>
                     <Parent> </Parent>
               </myContext.Provider>
        </>
    )
}

function Parent() {
    return <Child> </Child>
}



function Child() {

    const user = useContext(myContext);
    return (
        <>
        <GrandChild> </GrandChild>
        <h4>This is our new user {user}.</h4>
        </>
    )
}


function GrandChild() {
 
    const user = useContext(myContext);
    return (
    <>
          <hr />
          <h1>User:{user}</h1>
    </>
 )
}

export default SingleContext;