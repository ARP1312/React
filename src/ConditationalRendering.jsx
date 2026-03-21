
function ConditionalRendering() {


    let foodItems3 = [];
    let foodItems4 = ['Dosa', 'Idli', 'Raghi', 'Udit-vada', 'Uttapa'];


    if (foodItems3.length === 0) {

        return <h3>Food is unavailable</h3>
    }


    if (foodItems4.length === 0) {
        return <h3>Food is unavailable</h3>
    }





    return (

        <>


            <h1>South Indian food</h1>

            <ul className="list-group">
                {foodItems3.map((item3) => (
                    <li className="list-group-item">{item3}</li>
                ))}
            </ul>


            <hr></hr>


            <h1>South Indian food</h1>

            <ul className="list-group">

                {foodItems4.map((item4) => (
                    <li className="list-group-item">{item4}</li>
                ))}

            </ul>








        </>



    )
};



export default ConditionalRendering;