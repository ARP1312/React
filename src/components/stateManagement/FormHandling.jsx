import { useState } from "react";


const FormHandling = () => {


    const [name, setName] = useState('');




    return (

        <>
            <hr />
            <h1>using form handling.</h1>
          
            <input type="text" value={name} onChange={(evt) => setName(evt.target.value)}/>

            <h5><p>player1 = {name || 'Player'}</p></h5>
        </>

    );


};


export default FormHandling;