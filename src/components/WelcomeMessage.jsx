import myStyle from './WelcomeMessage.module.css'
import { TodoItemsContext } from '../store/Todo-items-store';
import { useContext } from 'react';


const WelcomeMessage = () => {

     const {todoItems} = useContext(TodoItemsContext);


return (

    <p className={myStyle.welcome}>Enjoy your day</p>

);

}



export default WelcomeMessage;