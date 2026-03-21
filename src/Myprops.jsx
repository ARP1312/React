function Myprops(props) {

    const {sports = 'cricket', car = 'mycar', hobbies} = props;

    return (
        <>
            <h1>Hello  {props.name}, {props.age},{props.city} ,{sports} {car} </h1>
    




        </>

    );
}


export default Myprops;