function Myprops2( {hobbies} ) {



    return (
        <>
         <h2>My Hobbies</h2>
            <ul>
                {hobbies.map((hoby,index) => (
                    
                     <li key={index}>{hoby}</li>
                ))}
            </ul>



        </>

    );
}


export default Myprops2;