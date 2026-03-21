import style from './StateMgt.module.css';
import { useState } from "react";
import ToggleText from "./ToggleText";
import LikeButton from "./LikeButton";
import MultipleStates from "./MultipleStates";
import UseObject from "./UseObject";
import FormHandling from "./FormHandling";
import KgPractice from './KgPractice';
import EnterCountry from './EnterCountry';


const StateMgt = () => {

    const [count, setCount] = useState(0);


    function increase() {

        setCount(count + 1);
    }

    function decrease() {

        setCount(count - 1);
    }



    return (

        <>
            <div className={style.stateMgt}>
            

            <h1>State management</h1>

            <h3>Count : {count}</h3>

            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
           
            <br />
            
            <ToggleText></ToggleText>
            <LikeButton></LikeButton>
            <MultipleStates></MultipleStates>
            <UseObject></UseObject>
            <FormHandling></FormHandling>
            <KgPractice></KgPractice>


            </div>

             <EnterCountry></EnterCountry>


        </>

    );



};



export default StateMgt;