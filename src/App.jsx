import React from "react";
import './App.css'
import MapMethod from "./MapMethod";
import ConditionalRendering from "./ConditationalRendering";
import ConditationalRenderingTernary from "./ConditationalRenderingTernary";
import ConditationalRenderingLogicalop from "./ConditationalRenderingLogicalop";
import BrandsItems from "./components/BrandsItems";
import ErrorMessage from "./components/ErrorMessage";
import Myprops from "./Myprops";
import Myprops2 from "./Myprops2";
import FunctionProps from "./Functionprops";
import APComponent from "./APComponent";
import Countries from "./Countries";
import HandlingEvents from "./components/handlingEvents/HandlingEvents";
import FunctionViaProps from "./components/functionViaProp/FunctionViaProps";
import StateMgt from "./components/stateManagement/StateMgt";
import FormHandling from "./components/formHandling/FormHandling";
import Parent from "./components/propsDrilling/Parent";
import Parent2 from "./components/stateLifting/Parent2";
import Parent3 from "./components/sharedStates/Parent3";
import SingleContext from "./components/useContextHook/SingleContext";
import ParentContext from "./components/useContextHook/ParentContext";
import ThemeChange from "./components/useContextHook/themeSwitch/ThemeChange";
import Authentication from "./components/useContextHook/auth-example/Authentication";
import UseEffectAll from "./components/useEffectHook/UseEffectAll";
import ReactRouterAll from "./components/reactRouter/ReactRouterAll";
import UseReducerAll from "./components/useReducerHook/UseReducerAll";
import UseMemoAll from "./components/useMemoHook/useMemoAll";
import UsecallbackEvery from "./components/useCallbackHook/UsecallbackEvery";
import UseLayoutEffectAll from "./components/useLayoutEffectHook/UseLayoutEffectAll";
import CustomHooksAll from "./components/customHooks/CustomHooksAll";
import HigherOrderCompTopicAll from "./components/higherOrderCompTopic/HigherOrderCompTopicAll";
import LazyLoadingAll from "./components/lazy-loading/LazyLoadingAll";
import CreatePortalAll from "./components/createPortal/CreatePortalAll";



function App() {



  return (
    <React.Fragment>
      <h1>Healthy food</h1>

      <ul className="list-group">
        <li className="list-group-item">Eggs</li>
        <li className="list-group-item">Chiken</li>
        <li className="list-group-item">Fish</li>
        <li className="list-group-item">Milk</li>
        <li className="list-group-item">vegatables</li>
      </ul>
    </React.Fragment>

  )
}

let brands = ['Apple', 'Nvidia', 'Meta', 'Microsoft', 'Google'];

const myhobbies = ['football', 'coding', 'traveling'];

const countries = ['USA', 'India', 'UK', 'Russia', 'France'];


const products = ['Maggi', 'Soya-Sauce', 'Milk', 'Chips', 'fruits'];

const elements = ['Gold', 'Silver', 'Copper', 'Aluminium'];

const parties = ['BJP','Congress','Shivsena','AAP','NCP','janta-dal'];





function message() {
  alert('Hello world, this is message box');
}
function messagebox() {
  alert('Avangers is my favourite movie');
}




export function FragmentShort() {
  return (<>
    <h1>Non Healthy food</h1>

    <ul className="list-group">
      <li className="list-group-item">Pizza</li>
      <li className="list-group-item">Burger</li>
      <li className="list-group-item">Coca cola</li>
      <li className="list-group-item">Hot dog</li>
      <li className="list-group-item">Chinese</li>
    </ul>

    <MapMethod> </MapMethod>

    <ConditionalRendering></ConditionalRendering>

    <ConditationalRenderingTernary></ConditationalRenderingTernary>

    <ConditationalRenderingLogicalop> </ConditationalRenderingLogicalop>





    <h1>Worlds top companies are here</h1>

    <ErrorMessage new1={brands}></ErrorMessage>
    <BrandsItems new2={brands}></BrandsItems>






    <Myprops name="Cristino ronaldo"></Myprops>
    <Myprops name="Lionel messi"></Myprops>

    <Myprops name="neymar" age={38} city='Kolhapur'> </Myprops>


    <Myprops sports='Football' car='bugati' > </Myprops>

    <Myprops2 hobbies={myhobbies}></Myprops2>

    <FunctionProps label='click me' handleClick={message}></FunctionProps>

    <FunctionProps label='just see' handleClick={messagebox}> </FunctionProps>

    <APComponent></APComponent>

    <Countries country={countries}></Countries>
 
   <HandlingEvents myevents = {products} > </HandlingEvents>
  
  
   <FunctionViaProps election={parties}> </FunctionViaProps>

   <StateMgt> </StateMgt>
   
   <FormHandling> </FormHandling>
   
   <Parent> </Parent>
 
   <Parent2></Parent2>

   <Parent3> </Parent3>
   
   <SingleContext></SingleContext>

  <ParentContext> </ParentContext>

  <ThemeChange> </ThemeChange>

  <Authentication> </Authentication>

  <UseEffectAll> </UseEffectAll> 

  <hr />
  <h1>React Router section start here</h1>
  <ReactRouterAll> </ReactRouterAll>  
    <a href="/comp1">component1</a>|
    <a href="/comp2">component2</a>|
    <a href="/comp3">component3</a>


  <UseReducerAll> </UseReducerAll>

  <UseMemoAll> </UseMemoAll>

  <UsecallbackEvery></UsecallbackEvery>

  <UseLayoutEffectAll> </UseLayoutEffectAll>

  <CustomHooksAll> </CustomHooksAll>

  <HigherOrderCompTopicAll></HigherOrderCompTopicAll>
 
  <LazyLoadingAll> </LazyLoadingAll>

  <CreatePortalAll> </CreatePortalAll>
  
  </>

  );



};







export default App;

