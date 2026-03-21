import React from "react";

function MapMethod() {

    let foodItems = ['tambda-pandhra', 'Misal', 'Vada-pav', 'Pohe', 'Gul', 'sugar'];
    let foodItems2 = ['Dhokla', 'Phapda', 'Samosa', 'Khakra', 'Gulab-jamun', 'kadhi'];

// conditational rendering using if else
    return (
        <>
            <hr />
            <h1>Kolhapuri Food = Map method without key</h1>

            <ul className="list-group">
                {foodItems.map((item) => (
                    <li className="list-group-item">{item}</li>
                ))}
            </ul>



            <hr />
            <h1>Gujrati Food = Map method with key</h1>

            <ul className="list-group">
                {foodItems2.map((item2) => (
                    <li key={item2} className="list-group-item">{item2}</li>
                ))}
            </ul>

        </>


    );
}



export default MapMethod;