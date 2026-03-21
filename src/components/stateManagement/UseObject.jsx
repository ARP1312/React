import { useState } from "react";


const UseObject = () => {


    const [player, setPlayer] = useState({
        name: 'Beckham',
        age: '35',
        club: 'manchester United'
    })




    return (

        <>
            <hr />
            <h1>use object </h1>
            <h5>player name = {player.name}</h5>
            <h6> age = {player.age}</h6>
            <h6> club = {player.club}</h6>

            <button onClick={() => setPlayer({ ...player, club: 'Real madrid' })}>Change club</button>
            
        </>

    );


};


export default UseObject;