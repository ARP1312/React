import Place from "./Place";
import Container from "./Container";


const Countries = ({ country }) => {

    return (

        <>
            <Container>

                <ul className="list-group">
                    {country.map((item) => (
                        <Place dest={item}> </Place>
                    ))}

                </ul>

            </Container>


            <Container>
                     
                     <p>This is are the most powerfull countries on this planet earth.</p>
            </Container>


        </>



    );
}


export default Countries;