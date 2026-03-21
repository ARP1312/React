

function withStyle(WrappComp) {
  
  
return function NewComp(myProp) {
 
    return(
        <div style={{
            border:'2px solid red',
            background:'yellow',
            padding:'50px',
            height:'50px'
            }}>
            <WrappComp {...myProp}> </WrappComp>
        </div>
         )


    }


}

export default withStyle