import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Comp1 from "./Comp1";
import Comp2 from "./Comp2";
import Comp3 from "./Comp3";
import CompValueRender from "./CompValueRender";
import NotFound from "./NotFound";
import ReactNavigate from "./ReactNavigate";
import ProductShow from "./ProductShow";
import Phone from "./Phone";
import Laptops from "./Laptops";
import mydesign from './ReactRouterAll.module.css';

function ReactRouterAll() {
  return (

<div className={mydesign.routerComponent}>


    <BrowserRouter> 

            <nav>
              <Link to='/comp1' className={mydesign.mycomp}>first-component</Link>
              <Link to='/comp2' className={mydesign.mycomp}>second-component</Link>
              <Link to='/comp3' className={mydesign.mycomp}>third-component</Link>
              <Link to='/comp4/10' className={mydesign.mycomp}>fourth-component</Link>
              <Link to='/comp5' className={mydesign.mycomp}>fifth-component</Link>
              <Link to='/product' className={mydesign.mycomp}>Products</Link>

            </nav>


<Routes> 


    <Route path="/comp1"  element={<Comp1> </Comp1>}/>
    <Route path="/comp2"  element={<Comp2> </Comp2>}/>
    <Route path="/comp3"  element={<Comp3> </Comp3>}/>
               {/* Routing with parameters */}
    <Route path="/comp4/:id" element={<CompValueRender> </CompValueRender>}/>
    <Route path="*" element={<NotFound> </NotFound>}/>
    <Route path="/comp5" element={<ReactNavigate></ReactNavigate>} />
              
    <Route path="/product" element={<ProductShow></ProductShow>} >
              
        <Route path="phone" element={<Phone> </Phone>} />
        <Route path="laptop" element={<Laptops> </Laptops>} />
  
    </Route>
      
      
      
</Routes>
    
    </BrowserRouter>

</div>

)
}

export default ReactRouterAll