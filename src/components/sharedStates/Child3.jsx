

function Child3({onChange}) {
    return (

        <>

            <input type="text" onChange={(evt) => onChange(evt.target.value)} />
            
        </>
    )
}

export default Child3;