import Child from "./Child";

function Parent(params) {
    
    const userName = 'Tony stark';

    return(

        <> 
           
           <Child name={userName}> </Child>

        </>
    )
}


export default Parent;