import Brands from "./Brands";




const BrandsItems = ({new2}) => {



    return (
            
            <ul className="list-group">

                {new2.map((item7) => (
                    <Brands brands = {item7}></Brands>
                ))}

            </ul>

    );
};


export default BrandsItems;