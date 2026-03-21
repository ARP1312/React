const ErrorMessage = ( {new1} ) => {

// using array destructuring


    return (
        <>
        {new1.length === 0 && <h3>I like Apple company.</h3>}
        </>
    );


};



export default ErrorMessage;