const Place = ({dest}) => {

    return (
        <>
             <li  key = {dest} className="list-group-item">{dest}</li>
        </>
    );
}


export default Place;