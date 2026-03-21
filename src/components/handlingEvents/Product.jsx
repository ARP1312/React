import productStyle from './Product.module.css'

const Product = ({ singleP , doubleP }) => {
   
   
   const handleBuyButton = (e) => {
      
      console.log(e);
      console.log(`${doubleP} twice Buy`);
      
   }
   
   
    return (

        <>


            <li className='list-group-item' >{singleP}

                <button  className={`${productStyle['button']} btn btn-info`}
                    onClick={() => console.log(`${singleP} being bought`)}
                >Buy</button>

            </li>


            <li className='list-group-item'>
                {doubleP}

                <button  className={`${productStyle['button']} btn btn-warning`}
                    onClick={(event) => handleBuyButton(event)}

                >Buy</button>  
            </li>



            
        </>
    );


}



export default Product;