export default function InlineCSS(){
   let name = 'Bend it like Beckham';
   let name2 = 'Long shot like Roberto carlos';
   let name3 = 'Argentina win the FIFA worldcup';

   
    const properties = {
        color:'red',
        textAlign:'center',
        backgroundColor:'aqua',
        fontSize:'70px'
    }

    return (
<>


         <h1 style={properties}>{name}</h1>

         <h2 style={{color:'green',textAlign:'center', textDecoration:'underline'}}>{name2}</h2>


          <h3 className='text3'>{name3}</h3>


</>
    );
}