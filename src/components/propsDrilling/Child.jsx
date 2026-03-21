import Grandchild from "./Grandchild";

function Child({name}) {
    

    return(

        <> 
           <Grandchild name2={name}> </Grandchild> 
        </>
    )
}


export default Child;