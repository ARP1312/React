import React from "react";

function conditationalRenderingTernary() {

    let foodItems5 = [];
    let foodItems6 = ['lamborghini', 'defender', 'supra', 'BMW', 'Mercedes'];



    return (

        <>

            <h1>Car Companies</h1>
            {foodItems5.length === 0 ? <h3>My favoyrite car is not available</h3> : null}
            <ul className="list-group">

                {foodItems5.map((item4) => (
                    <li className="list-group-item">{item4}</li>
                ))}

            </ul>


            <hr />


            <h1>My cars</h1>

            {foodItems6.length === 0 ? <h3>This is my favourite cars.</h3> : null}


            <ul className="list-group">

                {foodItems6.map((item5) => (
                    <li className="list-group-item">{item5}</li>
                ))}

            </ul>





        </>
    );

}




export default conditationalRenderingTernary;