function Children2({onChange}) {
    return (

        <>
        

        <hr />
        <h2>state lifting</h2>
        
        <input type="text" onChange={(e) => onChange(e.target.value)}/>

        </>
    )

}

export default Children2;