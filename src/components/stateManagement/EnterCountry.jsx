import { useState } from "react";
import CountryList from "./CountryList";
import style2 from "./EnterCountry.module.css"

const EnterCountry = () => {

  const [country, setCountry] = useState([]);



  const keyPress = (evt3) => {

    if (evt3.key === 'Enter') {

      let newCountry = evt3.target.value;

      evt3.target.value = "";

      let newItems = [...country, newCountry]

      setCountry(newItems);

    }



  }





  return (

    <>

      <div className={style2.countryListBorder}>



        <CountryList changeCountry={country} enterPress={keyPress} > </CountryList>





      </div>


    </>



  );

};


export default EnterCountry;