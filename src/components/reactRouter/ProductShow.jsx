import { Link, Outlet } from "react-router-dom"



function ProductShow() {
  return (
         
    <>
    <h1>This is product page</h1>


    <nav>
        <Link to='phone'>phone</Link>|
        <Link to='laptop'>laptop</Link>

    </nav>


    <Outlet/>


    </>

  )
}

export default ProductShow