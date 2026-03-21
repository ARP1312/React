
import Style from './CountryList.module.css';
import CountryItems from './CountryItems';



const CountryList = ({ changeCountry ,enterPress}) => {





    return (

        <>

            

             <h2 className={Style.countryListHeading}>Enter your favourite country</h2>

              <input type="text" className={Style.countryListInput}  onKeyDown={enterPress} />

                <ul className="list-group">

                    
                    {changeCountry.map((item1) => (
                            

                        <CountryItems myItem={item1} > </CountryItems>

                    ))}

                </ul>

            


        </>

    );


};


export default CountryList;